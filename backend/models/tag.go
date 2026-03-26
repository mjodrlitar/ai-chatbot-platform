package models

import "github.com/google/uuid"

type Tag struct {
	ID    uint16
	Name  string
	Count uint32
}

type ChatbotTag struct {
	ID        uuid.UUID `gorm:"type:uuid"`
	ChatbotID uuid.UUID `gorm:"type:uuid"`
	TagID     uint16
}
