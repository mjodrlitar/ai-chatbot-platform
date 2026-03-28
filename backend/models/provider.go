package models

type Provider struct {
	ProviderName    string `gorm:"not null"`
	APIKey          string `gorm:"not null; uniqueIndex"`
	ModelName       string `gorm:"not null"`
	APIURL          string `gorm:"not null"`
	User            User   `gorm:"foreignKey:ID"`
	CustomPrompt    string
	SetThink        bool `gorm:"not null"`
	ReasoningEffort string
}
