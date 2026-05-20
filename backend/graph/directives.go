package graph

import (
	"context"
	"errors"
	"strings"

	"server/middleware"
	"server/models"

	"github.com/99designs/gqlgen/graphql"
	"github.com/google/uuid"
	"github.com/vektah/gqlparser/v2/gqlerror"
	"gorm.io/gorm"
)

// NewDirectiveRoot returns GraphQL directive implementations (see schema.graphql).
func NewDirectiveRoot(db *gorm.DB) DirectiveRoot {
	return DirectiveRoot{
		HasAuthToken: hasAuthTokenDirective,
		BelongsTo:    belongsToDirective(db),
		IsPublic:     isPublicDirective(db),
	}
}

func hasAuthTokenDirective(ctx context.Context, obj any, next graphql.Resolver) (any, error) {
	info, ok := middleware.AuthFromContext(ctx)
	if !ok {
		return nil, gqlerror.Errorf("authentication required")
	}
	if info.Err != nil {
		return nil, gqlerror.Errorf("invalid or expired token")
	}
	if strings.TrimSpace(info.Email) == "" {
		return nil, gqlerror.Errorf("authentication required")
	}
	return next(ctx)
}

func belongsToDirective(db *gorm.DB) func(ctx context.Context, obj any, next graphql.Resolver) (any, error) {
	return func(ctx context.Context, obj any, next graphql.Resolver) (any, error) {
		fc := graphql.GetFieldContext(ctx)
		if fc == nil {
			return nil, gqlerror.Errorf("internal error: missing field context")
		}

		caller, err := loadAuthUser(ctx, db)
		if err != nil {
			return nil, err
		}

		switch fc.Object {
		case "Query":
			switch fc.Field.Name {
			case "getChatBot", "getBotsList":
				return next(ctx)
			case "getPersonaList":
				return belongsUserIDArg(ctx, db, next, fc, "user_id", caller.ID)
			case "getPersona":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Persona{}, caller.ID)
			case "getChatList":
				return belongsUserIDArg(ctx, db, next, fc, "user_id", caller.ID)
			case "getChatMessages":
				return belongsChatByID(ctx, db, next, fc, "id", caller.ID)
			case "getGenerationSettings":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.GenerationSettings{}, caller.ID)
			case "getProviderList":
				return belongsUserIDArg(ctx, db, next, fc, "user_id", caller.ID)
			case "getProvider":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Provider{}, caller.ID)
			default:
				return next(ctx)
			}
		case "Mutation":
			switch fc.Field.Name {
			case "uploadChatBotAvatar":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Chatbot{}, caller.ID)
			case "uploadPersonaAvatar":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Persona{}, caller.ID)
			case "editChatbot":
				fields, _ := fc.Args["fields"].(*models.ChatbotFields)
				if fields == nil || fields.ID == "" {
					return nil, gqlAPIError("BAD_USER_INPUT", "chatbot id is required")
				}
				bid, err := uuid.Parse(fields.ID)
				if err != nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "invalid chatbot id")
				}
				var bot models.Chatbot
				if err := db.WithContext(ctx).First(&bot, "id = ?", bid).Error; err != nil {
					if errors.Is(err, gorm.ErrRecordNotFound) {
						return nil, gqlAPIError("NOT_FOUND", "chatbot not found")
					}
					return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
				}
				if bot.UserID != caller.ID {
					return nil, gqlAPIError("FORBIDDEN", "not your chatbot")
				}
				return next(ctx)
			case "deleteChatbot":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Chatbot{}, caller.ID)
			case "editPersona":
				fields, _ := fc.Args["fields"].(*models.PersonaFields)
				if fields == nil || fields.ID == "" {
					return nil, gqlAPIError("BAD_USER_INPUT", "persona id is required")
				}
				pid, err := uuid.Parse(strings.TrimSpace(fields.ID))
				if err != nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "invalid persona id")
				}
				var p models.Persona
				if err := db.WithContext(ctx).First(&p, "id = ?", pid).Error; err != nil {
					if errors.Is(err, gorm.ErrRecordNotFound) {
						return nil, gqlAPIError("NOT_FOUND", "persona not found")
					}
					return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
				}
				if p.UserID != caller.ID {
					return nil, gqlAPIError("FORBIDDEN", "not your persona")
				}
				return next(ctx)
			case "deletePersona":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Persona{}, caller.ID)
			case "createNewChat":
				fields, _ := fc.Args["fields"].(*models.NewChat)
				if fields == nil || fields.PersonaID == nil || fields.ChatbotID == nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "personaID and chatbotID are required")
				}
				pid, err := uuid.Parse(strings.TrimSpace(*fields.PersonaID))
				if err != nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "invalid persona id")
				}
				var persona models.Persona
				if err := db.WithContext(ctx).First(&persona, "id = ?", pid).Error; err != nil {
					if errors.Is(err, gorm.ErrRecordNotFound) {
						return nil, gqlAPIError("NOT_FOUND", "persona not found")
					}
					return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
				}
				if persona.UserID != caller.ID {
					return nil, gqlAPIError("FORBIDDEN", "not your persona")
				}
				return next(ctx)
			case "deleteChat", "editChat":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Chat{}, caller.ID)
			case "sendMessage":
				return belongsChatByID(ctx, db, next, fc, "chat_id", caller.ID)
			case "deleteMessage", "editMessage":
				return belongsMessageByID(ctx, db, next, fc, "messageID", caller.ID)
			case "editGenerationSettings":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.GenerationSettings{}, caller.ID)
			case "addProvider":
				p, ok := fc.Args["provider"].(models.ProviderInput)
				if !ok {
					return nil, gqlAPIError("BAD_USER_INPUT", "provider is required")
				}
				if p.BelongsToID != nil {
					bid, err := uuid.Parse(strings.TrimSpace(*p.BelongsToID))
					if err != nil || bid != caller.ID {
						return nil, gqlAPIError("FORBIDDEN", "cannot create provider for another user")
					}
				}
				return next(ctx)
			case "editProvider", "deleteProvider":
				return belongsEntityByID(ctx, db, next, fc, "id", &models.Provider{}, caller.ID)
			default:
				return next(ctx)
			}
		default:
			return next(ctx)
		}
	}
}

func isPublicDirective(db *gorm.DB) func(ctx context.Context, obj any, next graphql.Resolver) (any, error) {
	return func(ctx context.Context, obj any, next graphql.Resolver) (any, error) {
		fc := graphql.GetFieldContext(ctx)
		if fc == nil {
			return nil, gqlerror.Errorf("internal error: missing field context")
		}

		switch fc.Object {
		case "Query":
			switch fc.Field.Name {
			case "searchBots":
				return next(ctx)
			case "getChatBot":
				idStr, ok := fc.Args["id"].(string)
				if !ok || strings.TrimSpace(idStr) == "" {
					return nil, gqlAPIError("BAD_USER_INPUT", "id is required")
				}
				bid, err := uuid.Parse(idStr)
				if err != nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "invalid chatbot id")
				}
				var bot models.Chatbot
				if err := db.WithContext(ctx).First(&bot, "id = ?", bid).Error; err != nil {
					if errors.Is(err, gorm.ErrRecordNotFound) {
						return nil, gqlAPIError("NOT_FOUND", "chatbot not found")
					}
					return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
				}
				if bot.IsPublic {
					return next(ctx)
				}
				caller, err := loadAuthUser(ctx, db)
				if err != nil {
					return nil, err
				}
				if bot.UserID != caller.ID {
					return nil, gqlAPIError("FORBIDDEN", "chatbot is private")
				}
				return next(ctx)
			case "getBotsList":
				return next(ctx)
			default:
				return next(ctx)
			}
		case "Mutation":
			if fc.Field.Name == "createNewChat" {
				fields, _ := fc.Args["fields"].(*models.NewChat)
				if fields == nil || fields.ChatbotID == nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "chatbotID is required")
				}
				bid, err := uuid.Parse(strings.TrimSpace(*fields.ChatbotID))
				if err != nil {
					return nil, gqlAPIError("BAD_USER_INPUT", "invalid chatbot id")
				}
				var bot models.Chatbot
				if err := db.WithContext(ctx).First(&bot, "id = ?", bid).Error; err != nil {
					if errors.Is(err, gorm.ErrRecordNotFound) {
						return nil, gqlAPIError("NOT_FOUND", "chatbot not found")
					}
					return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
				}
				caller, err := loadAuthUser(ctx, db)
				if err != nil {
					return nil, err
				}
				if !bot.IsPublic && bot.UserID != caller.ID {
					return nil, gqlAPIError("FORBIDDEN", "cannot start a chat with this chatbot")
				}
				return next(ctx)
			}
			return next(ctx)
		default:
			return next(ctx)
		}
	}
}

func belongsUserIDArg(ctx context.Context, db *gorm.DB, next graphql.Resolver, fc *graphql.FieldContext, arg string, callerID uuid.UUID) (any, error) {
	raw, ok := fc.Args[arg].(string)
	if !ok {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid argument")
	}
	uid, err := uuid.Parse(strings.TrimSpace(raw))
	if err != nil {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid user id")
	}
	if uid != callerID {
		return nil, gqlAPIError("FORBIDDEN", "access denied")
	}
	return next(ctx)
}

func belongsEntityByID(ctx context.Context, db *gorm.DB, next graphql.Resolver, fc *graphql.FieldContext, arg string, model any, callerID uuid.UUID) (any, error) {
	raw, ok := fc.Args[arg].(string)
	if !ok {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid argument")
	}
	id, err := uuid.Parse(strings.TrimSpace(raw))
	if err != nil {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid id")
	}
	switch model.(type) {
	case *models.Persona:
		var row models.Persona
		if err := db.WithContext(ctx).First(&row, "id = ?", id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, gqlAPIError("NOT_FOUND", "resource not found")
			}
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
		}
		if row.UserID != callerID {
			return nil, gqlAPIError("FORBIDDEN", "access denied")
		}
	case *models.Chatbot:
		var row models.Chatbot
		if err := db.WithContext(ctx).First(&row, "id = ?", id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, gqlAPIError("NOT_FOUND", "resource not found")
			}
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
		}
		if row.UserID != callerID {
			return nil, gqlAPIError("FORBIDDEN", "access denied")
		}
	case *models.Chat:
		var row models.Chat
		if err := db.WithContext(ctx).First(&row, "id = ?", id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, gqlAPIError("NOT_FOUND", "resource not found")
			}
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
		}
		if row.UserID != callerID {
			return nil, gqlAPIError("FORBIDDEN", "access denied")
		}
	case *models.GenerationSettings:
		var row models.GenerationSettings
		if err := db.WithContext(ctx).First(&row, "id = ?", id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, gqlAPIError("NOT_FOUND", "resource not found")
			}
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
		}
		if row.UserID != callerID {
			return nil, gqlAPIError("FORBIDDEN", "access denied")
		}
	case *models.Provider:
		var row models.Provider
		if err := db.WithContext(ctx).First(&row, "id = ?", id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, gqlAPIError("NOT_FOUND", "resource not found")
			}
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
		}
		if row.UserID != callerID {
			return nil, gqlAPIError("FORBIDDEN", "access denied")
		}
	default:
		return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "unsupported resource type")
	}
	return next(ctx)
}

func belongsChatByID(ctx context.Context, db *gorm.DB, next graphql.Resolver, fc *graphql.FieldContext, arg string, callerID uuid.UUID) (any, error) {
	raw, ok := fc.Args[arg].(string)
	if !ok {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid argument")
	}
	cid, err := uuid.Parse(strings.TrimSpace(raw))
	if err != nil {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid chat id")
	}
	var chat models.Chat
	if err := db.WithContext(ctx).First(&chat, "id = ?", cid).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, gqlAPIError("NOT_FOUND", "chat not found")
		}
		return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
	}
	if chat.UserID != callerID {
		return nil, gqlAPIError("FORBIDDEN", "access denied")
	}
	return next(ctx)
}

func belongsMessageByID(ctx context.Context, db *gorm.DB, next graphql.Resolver, fc *graphql.FieldContext, arg string, callerID uuid.UUID) (any, error) {
	raw, ok := fc.Args[arg].(string)
	if !ok {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid argument")
	}
	mid, err := uuid.Parse(strings.TrimSpace(raw))
	if err != nil {
		return nil, gqlAPIError("BAD_USER_INPUT", "invalid message id")
	}
	var msg models.Message
	if err := db.WithContext(ctx).First(&msg, "id = ?", mid).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, gqlAPIError("NOT_FOUND", "message not found")
		}
		return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
	}
	var chat models.Chat
	if err := db.WithContext(ctx).First(&chat, "id = ?", msg.ChatID).Error; err != nil {
		return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "authorization check failed")
	}
	if chat.UserID != callerID {
		return nil, gqlAPIError("FORBIDDEN", "access denied")
	}
	return next(ctx)
}
