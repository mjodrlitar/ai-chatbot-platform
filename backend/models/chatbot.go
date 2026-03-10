package models

import (
	"time"

	"gorm.io/gorm"
)

type Chatbot struct {
	gorm.Model
	Name              string
	PublicDescription string
	BelongsTo         User
	AvatarURL         string
	Tags              []Tag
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
