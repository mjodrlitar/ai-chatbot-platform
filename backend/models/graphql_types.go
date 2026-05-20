package models

type ChatbotFields struct {
	ID                string    `json:"id"`
	Name              *string   `json:"name,omitempty"`
	PublicDescription *string   `json:"publicDescription,omitempty"`
	BelongsToID       *string   `json:"belongsToID,omitempty"`
	AvatarURL         *string   `json:"avatarURL,omitempty"`
	Tags              []*string `json:"tags,omitempty"`
	IsPublic          *bool     `json:"isPublic,omitempty"`
	IsHiddenInfo      *bool     `json:"isHiddenInfo,omitempty"`
	Localname         *string   `json:"localname,omitempty"`
	Description       *string   `json:"description,omitempty"`
	FirstMessage      *string   `json:"firstMessage,omitempty"`
	Scenario          *string   `json:"scenario,omitempty"`
	MessageFormat     *string   `json:"messageFormat,omitempty"`
}

type ChatbotSearch struct {
	Items       []*Chatbot `json:"items"`
	TotalCount  int32      `json:"totalCount"`
	HasNextPage bool       `json:"hasNextPage"`
}

type Favorite struct {
	Chatbot   *Chatbot `json:"chatbot"`
	BelongsTo *User    `json:"belongsTo"`
}

type GenerationSettingsInput struct {
	ID           string   `json:"id"`
	BelongsToID  string   `json:"belongsToID"`
	TokenMaximum *int32   `json:"tokenMaximum,omitempty"`
	Temperature  *float64 `json:"temperature,omitempty"`
	ContextSize  *int32   `json:"contextSize,omitempty"`
}

type MessageInput struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type NewChat struct {
	ID        string  `json:"id"`
	Chatname  *string `json:"chatname,omitempty"`
	PersonaID *string `json:"personaID,omitempty"`
	ChatbotID *string `json:"chatbotID,omitempty"`
}

type PaginationInput struct {
	Offset *int32 `json:"offset,omitempty"`
	Limit  *int32 `json:"limit,omitempty"`
}

type PersonaFields struct {
	ID          string  `json:"id"`
	BelongsToID string  `json:"belongsToID"`
	Name        *string `json:"name,omitempty"`
	Description *string `json:"description,omitempty"`
	AvatarURL   *string `json:"avatarURL,omitempty"`
}

type ProviderInput struct {
	ID              string  `json:"id"`
	BelongsToID     *string `json:"belongsToID,omitempty"`
	IsSelected      *bool   `json:"isSelected,omitempty"`
	ProviderName    *string `json:"providerName,omitempty"`
	APIKey          *string `json:"apiKey,omitempty"`
	ModelName       *string `json:"modelName,omitempty"`
	APIURL          *string `json:"apiURL,omitempty"`
	CustomPrompt    *string `json:"customPrompt,omitempty"`
	SetThink        *bool   `json:"setThink,omitempty"`
	ReasoningEffort *string `json:"reasoningEffort,omitempty"`
}

type UserFields struct {
	Username    *string `json:"username,omitempty"`
	Email       *string `json:"email,omitempty"`
	Description *string `json:"description,omitempty"`
	AvatarURL   *string `json:"avatarURL,omitempty"`
}
