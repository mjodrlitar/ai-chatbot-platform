package db

import (
	"fmt"
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func buildDSN() string {
	// non-production version
	var (
		user   = os.Getenv("POSTGRES_USER")
		pass   = os.Getenv("POSTGRES_PASSWORD")
		host   = "db"
		port   = "5432"
		dbname = os.Getenv("POSTGRES_DB")
	)

	return fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Europe/Moscow",
		host, user, pass, dbname, port)
}
func Connection() (*gorm.DB, error) {
	dsn := buildDSN()
	// i dont see any reason to override config of gorm
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		return nil, fmt.Errorf("Error connecting to %s: %w", dsn, err)
	}
	return db, nil
}
