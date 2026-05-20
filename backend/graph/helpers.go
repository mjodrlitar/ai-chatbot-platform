package graph

import (
	"context"
	"errors"
	"log/slog"
	"strings"
	"unicode/utf8"

	"server/middleware"
	"server/models"

	"github.com/google/uuid"
	"github.com/vektah/gqlparser/v2/gqlerror"
	"gorm.io/gorm"
)

// gqlAPIError returns a GraphQL error with a given code and message.
func gqlAPIError(code, message string) error {
	return &gqlerror.Error{
		Message: message,
		Extensions: map[string]any{
			"code": code,
		},
	}
}

// loadAuthUser loads the authenticated user credentials from the context.
func loadAuthUser(ctx context.Context, db *gorm.DB) (*models.User, error) {
	auth, ok := middleware.AuthFromContext(ctx)
	if !ok || auth.Err != nil || auth.Email == "" {
		return nil, gqlAPIError("UNAUTHORIZED", "Authentication required")
	}
	email := strings.ToLower(strings.TrimSpace(auth.Email))
	var u models.User
	if err := db.WithContext(ctx).Where("email = ?", email).First(&u).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, gqlAPIError("UNAUTHORIZED", "User not found")
		}
		slog.Error("load auth user", "err", err)
		return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "failed to load user")
	}
	return &u, nil
}

// loadUserProvider returns the user's selected provider for AI generation.
func loadUserProvider(ctx context.Context, db *gorm.DB, userID uuid.UUID) (*models.Provider, error) {
	var provider models.Provider
	err := db.WithContext(ctx).
		Where("user_id = ? AND is_selected = ?", userID, true).
		First(&provider).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			slog.Error("load selected provider", "err", err)
			return nil, gqlAPIError("INTERNAL_SERVER_ERROR", "failed to find and load selected provider")
		}
	}
	return &provider, nil
}

// setSelectedProvider sets the selected provider for the user.
func setSelectedProvider(ctx context.Context, db *gorm.DB, userID, providerID uuid.UUID) error {
	return db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		if err := tx.Model(&models.Provider{}).
			Where("user_id = ?", userID).
			Update("is_selected", false).Error; err != nil {
			return err
		}
		res := tx.Model(&models.Provider{}).
			Where("id = ? AND user_id = ?", providerID, userID).
			Update("is_selected", true)
		if res.Error != nil {
			return res.Error
		}
		if res.RowsAffected == 0 {
			return gorm.ErrRecordNotFound
		}
		return nil
	})
}

// messageTokenSize calculates the token size of a message.
func messageTokenSize(content string) uint16 {
	n := utf8.RuneCountInString(content)
	if n <= 0 {
		return 1
	}
	if n > 65535 {
		return 65535
	}
	return uint16(n)
}
