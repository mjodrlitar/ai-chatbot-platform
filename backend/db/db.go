package db

import (
	"database/sql"
	"fmt"
	"log/slog"
	"os"

	"server/models"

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
func connection() (*gorm.DB, error) {
	dsn := buildDSN()

	// i dont see any reason to override config of gorm
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		return nil, fmt.Errorf("Error connecting to %s: %w", dsn, err)
	}
	return db, nil
}

func autoMigrate(db *gorm.DB) error {
	slog.Info("Installing an extension \"uuid-ossp\"")
	if err := db.Exec(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`).Error; err != nil {
		return fmt.Errorf("failed to ensure uuid extension: %w", err)
	}

	var Models = []interface{}{
		&models.User{},
		&models.Chatbot{},
		&models.Tag{},
		&models.Persona{},
		&models.Chat{},
		&models.Message{},
		&models.Provider{},
		&models.GenerationSettings{},
		&models.AuthPayload{},
	}
	return db.AutoMigrate(Models...)
}

func Init() *sql.DB {
	db, err := connection()
	if err != nil {
		slog.Error(fmt.Sprint(err.Error()))
		os.Exit(1)
	}

	slog.Info("Performing schema megration")
	if err := autoMigrate(db); err != nil {
		slog.Error(err.Error())
	}

	// to make db proper closure afterwards
	postgres, err := db.DB()
	if err != nil {
		slog.Error(err.Error())
	}
	return postgres

}
