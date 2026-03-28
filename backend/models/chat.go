package models

import "gorm.io/gorm"

type Chat struct {
	gorm.Model
	Chatname string    `gorm:"not null; index"`
	Messages []Message `gorm:"foreignKey:ID"`
}
