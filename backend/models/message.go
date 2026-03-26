package models

import (
	"time"

	"github.com/google/uuid"
)

type Message struct {
	ID        uuid.UUID
	Role      string
	Content   string
	TokenSize uint16
	ChatID    uint16
	BelongsTo Chat `gorm:"foreignKey:ChatID"`
	CreatedAt time.Time
	UpdatedAt time.Time
}
