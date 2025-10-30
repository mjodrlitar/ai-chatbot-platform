package main

import (
	"fmt"
	"os"

	"github.com/joho/godotenv"
)

func main() {
	fmt.Println("hello")
	err := godotenv.Load()
	if err != nil {
		os.Exit(1)
	}
	fmt.Println(`something from env: %s`, os.Getenv("USER_NOW"))
}
