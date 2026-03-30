package models

import "gorm.io/gorm"

type AuthPayload struct {
	gorm.Model
	Token  string `gorm:"unique; not null"`
	UserID User   `gorm:"foreignKey:ID"`
}
