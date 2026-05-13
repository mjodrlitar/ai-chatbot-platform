package resolvers_tests

import (
	"context"
	"errors"
	"testing"

	"server/graph"
	"server/models"

	"github.com/alexedwards/argon2id"
	"github.com/google/uuid"
	"github.com/vektah/gqlparser/v2/gqlerror"
)

// Tests for the registerUser GraphQL mutation (RegisterUser resolver).
func TestRegisterUserSuccess(t *testing.T) {
	ctx := context.Background()
	db := testSQLiteDB(t)
	r := graph.NewMutationResolver(db)

	user, err := r.RegisterUser(ctx, "alice", "Alice@Example.com", "password123")
	if err != nil {
		t.Fatalf("RegisterUser: %v", err)
	}
	if user.ID == uuid.Nil {
		t.Fatal("expected non-nil user ID")
	}
	if user.Username != "alice" {
		t.Errorf("username: got %q want %q", user.Username, "alice")
	}
	if user.Email != "alice@example.com" {
		t.Errorf("email: got %q want lowercased trimmed email", user.Email)
	}
	match, err := argon2id.ComparePasswordAndHash("password123", user.Password)
	if err != nil || !match {
		t.Fatalf("stored password should verify: match=%v err=%v", match, err)
	}

	user, err = r.RegisterUser(ctx, "4308", "4308@example.com", "password4308")
	if err != nil {
		t.Fatalf("RegisterUser second user: %v", err)
	}
	if user.Username != "4308" {
		t.Errorf("username: got %q want %q", user.Username, "4308")
	}
	if user.Email != "4308@example.com" {
		t.Errorf("email: got %q", user.Email)
	}
	match, err = argon2id.ComparePasswordAndHash("password4308", user.Password)
	if err != nil || !match {
		t.Fatalf("second user password verify: match=%v err=%v", match, err)
	}

	var count int64
	if err := db.Model(&models.User{}).Count(&count).Error; err != nil {
		t.Fatalf("count users: %v", err)
	}
	if count != 2 {
		t.Fatalf("user count: got %d want 2", count)
	}
}

func TestRegisterUserSuccessEmailTrimAndMinPassword(t *testing.T) {
	ctx := context.Background()
	db := testSQLiteDB(t)
	r := graph.NewMutationResolver(db)

	user, err := r.RegisterUser(ctx, "bob", "  BOB@Example.ORG  ", "12345678")
	if err != nil {
		t.Fatalf("RegisterUser: %v", err)
	}
	if user.Email != "bob@example.org" {
		t.Errorf("email: got %q", user.Email)
	}

	match, err := argon2id.ComparePasswordAndHash("12345678", user.Password)
	if err != nil || !match {
		t.Fatalf("password verify: match=%v err=%v", match, err)
	}
}

func TestRegisterUserValidationErrors(t *testing.T) {
	ctx := context.Background()

	cases := []struct {
		name     string
		username string
		email    string
		password string
	}{
		{"empty username", "", "a@b.co", "password123"},
		{"empty email", "alice", "", "password123"},
		{"empty password", "alice", "a@b.co", ""},
		{"whitespace email becomes empty", "alice", "   ", "password123"},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			db := testSQLiteDB(t)
			r := graph.NewMutationResolver(db)
			_, err := r.RegisterUser(ctx, tc.username, tc.email, tc.password)
			if err == nil {
				t.Fatal("expected error")
			}
			var gqlErr *gqlerror.Error
			if !errors.As(err, &gqlErr) || gqlErr.Extensions["code"] != "BAD_USER_INPUT" {
				t.Fatalf("expected BAD_USER_INPUT, got %#v", err)
			}
		})
	}
}

func TestRegisterUserErrors(t *testing.T) {
	ctx := context.Background()

	t.Run("duplicate email", func(t *testing.T) {
		db := testSQLiteDB(t)
		r := graph.NewMutationResolver(db)
		if _, err := r.RegisterUser(ctx, "alice", "dup@example.com", "password123"); err != nil {
			t.Fatalf("first register: %v", err)
		}
		_, err := r.RegisterUser(ctx, "bob", "dup@example.com", "password45678")
		if err == nil {
			t.Fatal("expected error for duplicate email")
		}
		var gqlErr *gqlerror.Error
		if !errors.As(err, &gqlErr) || gqlErr.Extensions["code"] != "CONFLICT" {
			t.Fatalf("expected CONFLICT gql error, got %#v", err)
		}
	})

	t.Run("short password", func(t *testing.T) {
		db := testSQLiteDB(t)
		r := graph.NewMutationResolver(db)
		_, err := r.RegisterUser(ctx, "alice", "a@b.co", "short")
		if err == nil {
			t.Fatal("expected error for short password")
		}
		var gqlErr *gqlerror.Error
		if !errors.As(err, &gqlErr) || gqlErr.Extensions["code"] != "BAD_USER_INPUT" {
			t.Fatalf("expected BAD_USER_INPUT, got %#v", err)
		}
	})

	t.Run("duplicate username", func(t *testing.T) {
		db := testSQLiteDB(t)
		r := graph.NewMutationResolver(db)
		if _, err := r.RegisterUser(ctx, "carol", "c1@example.com", "password123"); err != nil {
			t.Fatalf("first register: %v", err)
		}
		_, err := r.RegisterUser(ctx, "carol", "c2@example.com", "password45678")
		if err == nil {
			t.Fatal("expected error for duplicate username")
		}
		var gqlErr *gqlerror.Error
		if !errors.As(err, &gqlErr) || gqlErr.Extensions["code"] != "CONFLICT" {
			t.Fatalf("expected CONFLICT gql error, got %#v", err)
		}
	})

	t.Run("password seven chars rejected", func(t *testing.T) {
		db := testSQLiteDB(t)
		r := graph.NewMutationResolver(db)
		_, err := r.RegisterUser(ctx, "dave", "dave@example.com", "1234567")
		if err == nil {
			t.Fatal("expected error for 7-char password")
		}
		var gqlErr *gqlerror.Error
		if !errors.As(err, &gqlErr) || gqlErr.Extensions["code"] != "BAD_USER_INPUT" {
			t.Fatalf("expected BAD_USER_INPUT, got %#v", err)
		}
	})
}
