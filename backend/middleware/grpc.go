package middleware

// for calling a grpc function
// its will be one big file of code becuz
// i dont see a point to create SO MUCH
// ai-related files

import (
	"context"
	"fmt"
	"log/slog"
	"os"
	"server/models"
	"server/middleware/aiGRPC"
	"server/utils"
	"slices"
)

type ProviderData struct {
	ProviderName string

	// DANGER ZONE
	// decryption will be here
	APIKey    string
	ModelName string
	// techically all vars of structs is non-required
	// so api-url isnt necessary thing if we work
	// with known providers...
	APIUrl string

	CustomPrompt string // like message format but more setup
	SetThink     bool   // no way, 1st non-string type

	// in general not so much used thing becuz
	// iirc only OpenAI and e-Hub can deal with it
	ReasoningEffort string
}
type GenerationSettings struct {
	// tokenMaximum about limit of tokens
	// can be in _one message_
	TokenMaximum uint16

	// 🥵🥵🥵... nvm, how creativily
	// llm can answer
	// range is 0.1 to 1.0
	// (or 2.0 if llm can provide it)
	Temperature float32
}

type UserSettings struct {
	GenSettings GenerationSettings
	Provider    ProviderData
}

// about optimization thing
// i dont know how much user will type a desc and scenario
// of his chatbot, so i use pointer
// for big data things
func prepareChatbot(c *models.Chatbot) *aiGRPC.ChatbotData {
	return &aiGRPC.ChatbotData{
		Name:          c.Localname,
		Description:   c.Description,
		Scenario:      c.Scenario,
		MessageFormat: c.MessageFormat,
	}
}

// ...i hope there is no so much information
// will be...
func preparePersona(p *models.Persona) *aiGRPC.PersonaData {
	return &aiGRPC.PersonaData{
		Name:        p.Name,
		Description: p.Description,
	}
}

func prepareProvider(p models.Provider) (*aiGRPC.Provider, error) {
	decryptedKey, err := utils.Decrypt(p.APIKey, os.Getenv("AES_KEY"))
	if err != nil {
		// and yeah, it will be REAL problem if something NOT okay with key
		slog.Error("Issue with decrypting of key. Stopping preparing...")
		return nil, fmt.Errorf("CANNOT DECRYPT THE APIKEY.")
	}
	return &aiGRPC.Provider{
		ProviderName:    p.ProviderName,
		ModelName:       p.ModelName,
		APIKey:          decryptedKey,
		APIURL:          p.APIURL,
		CustomPrompt:    p.CustomPrompt,
		SetThink:        p.SetThink,
		ReasoningEffort: p.ReasoningEffort,
	}, nil
}

func prepareGenSettings(g models.GenerationSettings) *aiGRPC.GenerationSettings {
	return &aiGRPC.GenerationSettings{
		TokenMaximum: g.TokenMaximum,
		Temperature:  g.Temperature,
	}
}

func createUserSettings(p models.Provider, g models.GenerationSettings) *aiGRPC.UserSettings {
	prov, err := prepareProvider(p)
	if err != nil {
		slog.Error(fmt.Sprintf("Error while preparing provider: %s", err.Error()))
	}
	return &aiGRPC.UserSettings{
		Provider:           prov,
		GenerationSettings: prepareGenSettings(g),
	}
}

func prepareMessages(
	size models.GenerationSettings,
	messages *[]models.Message,
) []*aiGRPC.GenerateRequest_Message {
	contextSize := size.ContextSize
	currentBuffer := uint32(0)
	list := []*aiGRPC.GenerateRequest_Message{} // finished list of all messages
	for i := len(*messages) - 1; i >= 0; i-- {
		if contextSize < currentBuffer {
			break
		}
		list = append(list, &aiGRPC.GenerateRequest_Message{
			Role:    (*messages)[i].Role,
			Content: (*messages)[i].Content,
		})
		currentBuffer += uint32((*messages)[i].TokenSize)
	}
	// and lets return it in normal format
	slices.Reverse(list)
	return list
}

// async func!
func SendRequest(
	// main grpc context
	ctx context.Context,
	// client
	client aiGRPC.ResponseClient,
	// required models
	chatbot *models.Chatbot,
	persona *models.Persona,
	provider *models.Provider,
	genSetup *models.GenerationSettings,
	messages *[]models.Message,
) (*aiGRPC.ReplyRequest, error) {
	req, err := client.Generate(ctx, &aiGRPC.GenerateRequest{
		ChatbotData: prepareChatbot(chatbot),
		PersonaData: preparePersona(persona),
		Settings:    createUserSettings(*provider, *genSetup),
		Context:     prepareMessages(*genSetup, messages),
	})
	if err != nil {
		slog.Error(fmt.Sprintf("Error while sending request to module: %s", err.Error()))
		return nil, err
	}
	return req, nil

	// Function will return ReplyRequest structure which contain:
	/*
		type ReplyRequest struct {
		state         protoimpl.MessageState
		sizeCache     protoimpl.SizeCache
		unknownFields protoimpl.UnknownFields

		Content      string
		Role         string
		ThinkContent string
		OutputTokens uint32
	*/
}
