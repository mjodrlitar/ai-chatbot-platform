// Something like "API for getting JWT sub (email in our case) from request context"
package middleware

import "context"

type authContextKey struct{}

var authKey = authContextKey{}

// AuthInfo holds JWT-derived identity for a single HTTP request.
type AuthInfo struct {
	Email string // non-empty when the bearer token was valid
	Err   error  // set when Authorization was present but unusable
}

// ContextWithAuth returns ctx carrying auth info for downstream handlers (e.g. GraphQL).
func ContextWithAuth(ctx context.Context, info AuthInfo) context.Context {
	return context.WithValue(ctx, authKey, info)
}

// AuthFromContext returns auth info attached by GraphQLAuthMiddleware.
func AuthFromContext(ctx context.Context) (AuthInfo, bool) {
	v := ctx.Value(authKey)
	if v == nil {
		return AuthInfo{}, false
	}
	info, ok := v.(AuthInfo)
	return info, ok
}
