package models

import (
	"time"

	"github.com/google/uuid"
)

type GenerationSettings struct {
	ID           uuid.UUID `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	TokenMaximum uint32    `gorm:"not null" json:"tokenMaximum"`
	Temperature  float32   `gorm:"not null" json:"temperature"`
	ContextSize  uint32    `gorm:"not null" json:"contextSize"`
	UserID       uuid.UUID `gorm:"type:uuid;not null;index" json:"userId"`
	User         User      `gorm:"foreignKey:UserID;references:ID" json:"user"`
	BelongsTo    *User     `gorm:"foreignKey:UserID;references:ID" json:"belongsTo"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}
