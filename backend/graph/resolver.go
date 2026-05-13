package graph

import (
	"server/middleware/aiGRPC"
	"gorm.io/gorm"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require
// here.

type Resolver struct {
	DB *gorm.DB
	AIClient aiGRPC.ResponseClient
}

// Because I decided to separete resolvers unit tests into a different package,
// I can't use unexported mutationResolver and queryResolver types.

// NewMutationResolver returns the gqlgen MutationResolver implementation backed by db.
// graph/resolvers_tests uses this instead of unexported types.
func NewMutationResolver(db *gorm.DB) MutationResolver {
	return &mutationResolver{Resolver: &Resolver{DB: db}}
}

// NewQueryResolver returns the gqlgen QueryResolver implementation backed by db.
func NewQueryResolver(db *gorm.DB) QueryResolver {
	return &queryResolver{Resolver: &Resolver{DB: db}}
}
