package models

type Provider struct {
	ProviderName    string
	APIKey          string
	ModelName       string
	APIURL          string
	BelongsTo       User
	CustomPrompt    string
	SetThink        bool
	ReasoningEffort string
}
