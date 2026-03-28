package models

import "github.com/google/uuid"

type Tag struct {
	ID    uint16 `gorm:"not null;uniqueIndex"`
	Name  string `gorm:"not null"`
	Count uint32
}

type ChatbotTag struct {
	ID        uuid.UUID `gorm:"type:uuid; index"`
	ChatbotID uuid.UUID `gorm:"type:uuid; unique"`
	TagID     uint16    `gorm:"type:uuid; unique"`
}
