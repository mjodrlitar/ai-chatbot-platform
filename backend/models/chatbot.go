package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Chatbot struct {
	gorm.Model
	ID                uuid.UUID `gorm:"primaryKey; index; type:uuid"`
	Name              string    `gorm:"not null;"`
	PublicDescription string
	UserID            uuid.UUID
	User              User `gorm:"foreignKey:UserID"`
	AvatarURL         string
	Tags              []Tag  `gorm:"foreignKey:ID"`
	IsPublic          bool   `gorm:"not null"`
	IsHiddenInfo      bool   `gorm:"not null"`
	LocalName         string `gorm:"not null"`
	Description       string `gorm:"not null"`
	FirstMessage      string `gorm:"not null"`
	Scenario          string
	MessageFormat     string
	SessionCount      uint32
}
