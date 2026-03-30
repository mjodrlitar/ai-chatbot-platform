package models

import (
	"gorm.io/gorm"
)

type Persona struct {
	gorm.Model
	Name        string `gorm:"not null"`
	Description string `gorm:"not null"`
	AvatarURL   string
	UserID      User `gorm:"foreignKey:ID"`
}
