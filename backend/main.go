package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"

	"server/utils"
)

func main() {
	fmt.Printf("[ DEBUG ] - memory amount to use: %v\n", utils.HashPasswordParams.Memory)
	fmt.Println("[  OK  ] - Server started")
	err := godotenv.Load()
	if err != nil {
		os.Exit(1)
	}

	r := gin.Default()

	r.POST("/api/v1", func(c *gin.Context) {
		c.JSON(http.StatusOK,
			gin.H{
				"message": "[ AriaAPIv1 ]",
			})
	})

	if err := r.Run(); err != nil {
		log.Fatal("issue with API")
	}
}
