package models

import (
	"gorm.io/gorm"
)

type Persona struct {
	gorm.Model
	Name        string
	Description string
	AvatarURL   string
	BelongsTo   User
}
