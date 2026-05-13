package middleware

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

// GraphQLAuthMiddleware parses Authorization: Bearer <jwt>, verifies it, and stores
// AuthInfo on the request context. Fields without @hasAuthToken ignore this 
func GraphQLAuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()
		h := r.Header.Get("Authorization")
		if h == "" {
			next.ServeHTTP(w, r)
			return
		}

		const prefix = "Bearer "
		if !strings.HasPrefix(h, prefix) {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: fmt.Errorf("invalid Authorization scheme")})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		raw := strings.TrimSpace(strings.TrimPrefix(h, prefix))
		if raw == "" {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: fmt.Errorf("empty bearer token")})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		tok, err := VerifyToken(raw)
		if err != nil {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: err})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}
		if !tok.Valid {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: fmt.Errorf("invalid token")})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		claims, ok := tok.Claims.(jwt.MapClaims)
		if !ok {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: fmt.Errorf("invalid claims")})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		sub, _ := claims["sub"].(string)
		sub = strings.TrimSpace(sub)
		if sub == "" {
			ctx = ContextWithAuth(ctx, AuthInfo{Err: fmt.Errorf("missing sub claim")})
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		ctx = ContextWithAuth(ctx, AuthInfo{Email: sub})
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}
