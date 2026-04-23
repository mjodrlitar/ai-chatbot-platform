package models

type Tag struct {
	ID       uint16    `gorm:"primaryKey;autoIncrement" json:"id"`
	Name     string    `gorm:"not null;uniqueIndex" json:"name"`
	Count    uint32    `json:"count"`
	Chatbots []Chatbot `gorm:"many2many:chatbot_tags;" json:"chatbots"`
}
