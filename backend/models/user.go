package models

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID           uuid.UUID            `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	Username     string               `gorm:"type:varchar(255); not null" json:"username"`
	Password     string               `gorm:"not null" json:"-"` // there is only hash!
	Email        string               `gorm:"not null; unique" json:"email"`
	Description  string               `json:"description"`
	AvatarURL    string               `json:"avatarUrl"`
	Chatbots     []Chatbot            `gorm:"foreignKey:UserID"`
	Chats        []Chat               `gorm:"foreignKey:UserID"`
	Personas     []Persona            `gorm:"foreignKey:UserID"`
	Providers    []Provider           `gorm:"foreignKey:UserID"`
	Settings     []GenerationSettings `gorm:"foreignKey:UserID"`
	AuthPayloads []AuthPayload        `gorm:"foreignKey:UserID"`
	CreatedAt    time.Time
	UpdatedAt    time.Time
}
