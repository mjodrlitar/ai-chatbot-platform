package middleware

import (
	"github.com/golang-jwt/jwt/v5"
	"os"
	"time"
)

// use godotenv.Overload() for global envs
var signKey = []byte(os.Getenv("jwtSignKey"))

// dont forget verify password first!
// token creation will be based on email
func GenerateToken(userEmail string) (string, error) {
	payload := jwt.MapClaims{
		"sub": userEmail,

		// working only 24 hours
		// if there will be WebSocket implementation
		// then decrease it to 30-60 minutes
		"exp": time.Now().Add(time.Hour * 24).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, payload)

	return token.SignedString(signKey)
}

func VerifyToken(tokenString string) (*jwt.Token, error) {

	return jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		return signKey, nil
	})
}
