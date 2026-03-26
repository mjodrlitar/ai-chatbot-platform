package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Persona struct {
	gorm.Model
	Name        string
	Description string
	AvatarURL   string
	UserID      uuid.UUID `gorm:"type:uuid"`
	BelongsTo   User      `gorm:"foreignKey:UserID"`
}
