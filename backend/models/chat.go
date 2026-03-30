package models

import "gorm.io/gorm"

type Chat struct {
	gorm.Model
	Chatname  string  `gorm:"not null; index"`
	PersonaID Persona `gorm:"foreignKey:ID"`
	ChatbotID Chatbot `gorm:"foreignKey:ID"`
	Messages  []Message
}
