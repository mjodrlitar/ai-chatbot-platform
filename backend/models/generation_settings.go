package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type GenerationSettings struct {
	gorm.Model
	TokenMaximum uint32  `gorm:"not null"`
	Temperature  float32 `gorm:"not null"`
	ContextSize  uint32  `gorm:"not null"`
	UserID       uuid.UUID
	User         User `gorm:"foreignKey:UserID"`
}
