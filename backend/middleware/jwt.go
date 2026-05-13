package middleware

import (
	"fmt"
	"os"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func jwtSignKey() ([]byte, error) {
	// Read on each use so keys from .env are visible after godotenv.Load in main
	// (package-level init would run before env files are loaded).
	k := firstNonEmpty(os.Getenv("JWT_SIGN_KEY"), os.Getenv("jwtSignKey"))
	if k == "" {
		return nil, fmt.Errorf("JWT_SIGN_KEY (or jwtSignKey) must be set to a non-empty secret")
	}
	return []byte(k), nil
}

func firstNonEmpty(a, b string) string {
	a, b = strings.TrimSpace(a), strings.TrimSpace(b)
	if a != "" {
		return a
	}
	return b
}

// GenerateToken issues a JWT with sub = userEmail. Requires JWT_SIGN_KEY in the environment.
func GenerateToken(userEmail string) (string, error) {
	key, err := jwtSignKey()
	if err != nil {
		return "", err
	}

	payload := jwt.MapClaims{
		"sub": strings.TrimSpace(userEmail),
		"exp": time.Now().Add(time.Hour * 24).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, payload)
	return token.SignedString(key)
}

// VerifyToken parses and validates a JWT using the same key as GenerateToken.
func VerifyToken(tokenString string) (*jwt.Token, error) {
	key, err := jwtSignKey()
	if err != nil {
		return nil, err
	}

	return jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		return key, nil
	})
}
