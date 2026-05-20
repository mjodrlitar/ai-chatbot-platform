package models

import (
	"time"

	"github.com/google/uuid"
)

type Provider struct {
	ID              uuid.UUID `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	ProviderName    string    `gorm:"not null" json:"providerName"`
	APIKey          string    `gorm:"not null;uniqueIndex" json:"apiKey"`
	ModelName       string    `gorm:"not null" json:"modelName"`
	APIURL          string    `gorm:"not null" json:"apiUrl"`
	UserID          uuid.UUID `gorm:"type:uuid;not null;index" json:"userId"`
	User            User      `gorm:"foreignKey:UserID;references:ID" json:"user"`
	BelongsTo       *User     `gorm:"foreignKey:UserID;references:ID" json:"belongsTo"`
	CustomPrompt    string    `json:"customPrompt"`
	SetThink        bool      `gorm:"not null" json:"setThink"`
	ReasoningEffort string    `json:"reasoningEffort"`
	IsSelected      bool      `gorm:"not null;default:false;index" json:"isSelected"`
	CreatedAt       time.Time `json:"createdAt"`
	UpdatedAt       time.Time `json:"updatedAt"`
}
