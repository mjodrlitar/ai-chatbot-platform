package models

import (
	"time"

	"github.com/google/uuid"
)

type Persona struct {
	ID          uuid.UUID `gorm:"type:uuid;primaryKey;default:uuid_generate_v4()" json:"id"`
	Name        string    `gorm:"not null" json:"name"`
	Description string    `gorm:"not null" json:"description"`
	AvatarURL   string    `json:"avatarUrl"`
	UserID      uuid.UUID `gorm:"type:uuid;not null;index" json:"userId"`
	User        User      `gorm:"foreignKey:UserID;references:ID" json:"user"`
	BelongsTo   *User     `gorm:"foreignKey:UserID;references:ID" json:"belongsTo"`
	Chats       []Chat    `gorm:"foreignKey:PersonaID" json:"chats"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}
