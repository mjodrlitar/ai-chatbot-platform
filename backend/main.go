package main

import (
	"server/db"

	"github.com/joho/godotenv"
)

func main() {
	godotenv.Load()
	db, err := db.Connection()
	if err != nil {
		panic("wtf")
	}
	db.AutoMigrate()
}
