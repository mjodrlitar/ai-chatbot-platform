package models

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID          uuid.UUID `gorm:"type:uuid;primary_key; uniqueIndex" json:"id"`
	Username    string    `gorm:"type:varchar(255); not null" json:"username"`
	Password    string    `gorm:"not null" json:"password"` // there is only hash!
	Email       string    `gorm:"not null; unique"`
	Description string
	AvatarUrl   string
	Chatbots    []Chatbot
	Chats       []Chat `gorm:"foreignKey:ID"`
	Personas    []Persona
	CreatedAt   time.Time
	UpdatedAt   time.Time
}
