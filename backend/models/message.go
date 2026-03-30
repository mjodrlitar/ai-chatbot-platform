package models

import (
	"time"

	"github.com/google/uuid"
)

type Message struct {
	ID        uuid.UUID `gorm:"type:uuid; index"`
	Role      string    `gorm:"not null"`
	Content   string    `gorm:"not null"`
	TokenSize uint16    `gorm:"not null"`
	ChatID    uuid.UUID `gorm:"type:uuid"`
	chat      Chat      `gorm:"foreignKey:ChatID"`
	CreatedAt time.Time
	UpdatedAt time.Time
}
