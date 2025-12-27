package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type User struct {
	ID       uuid.UUID `gorm:"primary_key" json:"id"`
	Username string    `gorm:"type:varchar(255);NOTNULL" json:"username"`
	Password string    `gorm:"NOTNULL" json:"password"` // there is only hash!

	// customization types
}
