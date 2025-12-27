package main

import (
	"github.com/joho/godotenv"
	"server/db"
)

func main() {
	godotenv.Load()
	db := db.Connection()
	db.AutoMigrate()
}
