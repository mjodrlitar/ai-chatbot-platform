package models

import (
	"time"

	"github.com/google/uuid"
)

type Chatbot struct {
	ID                uuid.UUID `gorm:"primaryKey;index;type:uuid;default:uuid_generate_v4()"`
	Name              string    `gorm:"not null;"`
	PublicDescription string
	AvatarURL         string
	Tags              []Tag  `gorm:"many2many:chatbot_tags;"`
	IsPublic          bool   `gorm:"not null"`
	IsHiddenInfo      bool   `gorm:"not null"`
	Localname         string `gorm:"not null"`
	Description       string `gorm:"not null"`
	FirstMessage      string `gorm:"not null"`
	Scenario          string
	MessageFormat     string
	SessionCount      uint32
	UserID            uuid.UUID `gorm:"type:uuid;not null;index"`
	User              User      `gorm:"foreignKey:UserID;references:ID"`
	BelongsTo         *User     `gorm:"foreignKey:UserID;references:ID"`
	CreatedAt         time.Time
	UpdatedAt         time.Time
}
