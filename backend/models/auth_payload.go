package models

type AuthPayload struct {
	Token  string `gorm:"unique; not null"`
	UserID User   `gorm:"foreignKey:ID; not null"`
}
