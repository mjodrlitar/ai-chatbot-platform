package db

import (
	"fmt"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"os"
)

func buildDSN() string {
	// non-production version
	var (
		user   = os.Getenv("PG_USERNAME")
		pass   = os.Getenv("PG_PASSWORD")
		host   = "localhost"
		port   = "5432"
		dbname = os.Getenv("PG_DB")
	)

	return fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Europe/Moscow",
		host, user, pass, dbname, port)
}
func Connection() (*gorm.DB, error) {
	// i dont see any reason to override config of gorm
	db, err := gorm.Open(postgres.Open(buildDSN()), &gorm.Config{})
	if err != nil {
		fmt.Println("Something went wrong (db.go)")
		return nil, err
	}
	return db, nil
}
