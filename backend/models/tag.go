package models

import "github.com/google/uuid"

type Tag struct {
	ID    uint16 `gorm:"not null;uniqueIndex"`
	Name  string `gorm:"not null"`
	Count uint32
}

type ChatbotTag struct {
	ID        uuid.UUID `gorm:"type:uuid; index"`
	ChatbotID Chatbot   `gorm:"type:uuid; foreignKey:ID"`
	TagID     Tag       `gorm:"type:uuid; foreignKey:ID"`
}
