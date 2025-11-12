package main

import (
	"fmt"
	"os"

	"github.com/joho/godotenv"
)

func main() {
	fmt.Println("backend started")
	err := godotenv.Load()
	if err != nil {
		os.Exit(1)
	}
}
