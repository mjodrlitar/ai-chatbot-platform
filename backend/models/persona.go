package models

import (
	"gorm.io/gorm"
)

type Persona struct {
	gorm.Model
	Name        string `gorm:"not null"`
	Description string `gorm:"not null"`
	AvatarURL   string
	User        User `gorm:"foreignKey:ID"`
}
