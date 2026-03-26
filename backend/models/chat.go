package models

import "gorm.io/gorm"

type Chat struct {
	gorm.Model
	Chatname string
	Messages []Message `gorm:"foreignKey:ChatID"`
}
