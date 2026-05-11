package models

import (
	"time"

	"github.com/google/uuid"
)

type Chat struct {
	ID        uuid.UUID  `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	Chatname  string     `gorm:"not null;index" json:"chatname"`
	UserID    uuid.UUID  `gorm:"type:uuid;not null;index" json:"userId"`
	User      User       `gorm:"foreignKey:UserID;references:ID" json:"user"`
	PersonaID *uuid.UUID `gorm:"type:uuid;index" json:"personaId,omitempty"`
	Persona   Persona    `gorm:"foreignKey:PersonaID;references:ID" json:"persona"`
	ChatbotID uuid.UUID  `gorm:"type:uuid;not null;index" json:"chatbotId"`
	Chatbot   Chatbot    `gorm:"foreignKey:ChatbotID;references:ID" json:"chatbot"`
	Messages  []Message  `gorm:"foreignKey:ChatID" json:"messages"`
	CreatedAt time.Time  `json:"createdAt"`
	UpdatedAt time.Time  `json:"updatedAt"`
}
