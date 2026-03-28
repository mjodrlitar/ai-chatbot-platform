package models

import (
	"gorm.io/gorm"
)

type GenerationSettings struct {
	gorm.Model
	TokenMaximum uint32  `gorm:"not null"`
	Temperature  float32 `gorm:"not null"`
	ContextSize  uint32  `gorm:"not null"`
	User         User    `gorm:"foreignKey:ID"`
}
