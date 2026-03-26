package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Chatbot struct {
	gorm.Model
	Name              string
	PublicDescription string
	UserID            uuid.UUID
	BelongsTo         User `gorm:"foreignKey:UserID"`
	AvatarURL         string
	Tags              []Tag `gorm:"foreignKey:ID"`
	IsPublic          bool
	IsHiddenInfo      bool
	LocalName         string
	Description       string
	FirstMessage      string
	Scenario          string
	MessageFormat     string
	SessionCount      uint32
	CreatedAt         time.Time
	UpdatedAt         time.Time
}
