package models

import (
	"time"

	"github.com/google/uuid"
)

type Message struct {
	ID        uuid.UUID `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	Role      string    `gorm:"not null"`
	Content   string    `gorm:"not null"`
	TokenSize uint16    `gorm:"not null"`
	ChatID    uuid.UUID `gorm:"type:uuid;not null;index"`
	Chat      Chat      `gorm:"foreignKey:ChatID;references:ID"`
	CreatedAt time.Time
	UpdatedAt time.Time
}
