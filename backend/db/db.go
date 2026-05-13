package db

import (
	"fmt"
	"log/slog"
	"os"
	"strings"

	"server/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func firstNonEmpty(values ...string) string {
	for _, v := range values {
		if s := strings.TrimSpace(v); s != "" {
			return s
		}
	}
	return ""
}

func defaultPostgresHost() string {
	if _, err := os.Stat("/.dockerenv"); err == nil {
		return "db"
	}
	return "localhost"
}

// postgresHostForDSN resolves host for the DSN. Inside Docker, a host .env often
// sets POSTGRES_HOST=localhost; that points at the app container itself, so we use the db service name.
func postgresHostForDSN() string {
	host := firstNonEmpty(os.Getenv("POSTGRES_HOST"), defaultPostgresHost())
	if _, err := os.Stat("/.dockerenv"); err == nil {
		switch host {
		case "localhost", "127.0.0.1", "::1":
			return "db"
		}
	}
	return host
}

func buildDSN() string {
	user := firstNonEmpty(os.Getenv("POSTGRES_USER"), os.Getenv("PG_USERNAME"))
	pass := firstNonEmpty(os.Getenv("POSTGRES_PASSWORD"), os.Getenv("PG_PASSWORD"))
	dbname := firstNonEmpty(os.Getenv("POSTGRES_DB"), os.Getenv("PG_DB"))
	host := postgresHostForDSN()
	port := firstNonEmpty(os.Getenv("POSTGRES_PORT"), "5432")
	sslmode := firstNonEmpty(os.Getenv("POSTGRES_SSLMODE"), "disable")
	tz := firstNonEmpty(os.Getenv("POSTGRES_TIMEZONE"), "Europe/Moscow")

	return fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=%s TimeZone=%s",
		host, user, pass, dbname, port, sslmode, tz)
}

func connection() (*gorm.DB, error) {
	dsn := buildDSN()

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		return nil, fmt.Errorf("postgres connection failed (host=%s db=%s): %w",
			postgresHostForDSN(),
			firstNonEmpty(os.Getenv("POSTGRES_DB"), os.Getenv("PG_DB")),
			err)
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

func Init() *gorm.DB {
	db, err := connection()
	if err != nil {
		slog.Error(err.Error())
		os.Exit(1)
	}

	slog.Info("Performing schema migration")
	if err := autoMigrate(db); err != nil {
		slog.Error("database migration failed", "err", err)
		os.Exit(1)
	}

	return db
}
