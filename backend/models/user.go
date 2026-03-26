package models

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID          uuid.UUID `gorm:"type:uuid;primary_key" json:"id"`
	Username    string    `gorm:"type:varchar(255);NOTNULL" json:"username"`
	Password    string    `gorm:"NOTNULL" json:"password"` // there is only hash!
	Email       string
	Description string
	AvatarUrl   string
	CreatedAt   time.Time
	UpdatedAt   time.Time
}
