package graph

import (
	"io"
	"os"
	"path/filepath"
	"strings"

	"server/models"

	"github.com/99designs/gqlgen/graphql"
	"github.com/google/uuid"
)

const maxAvatarBytes = 5 << 20 // 5 MiB

var allowedAvatarMIME = map[string]string{
	"image/jpeg": ".jpg",
	"image/png":  ".png",
	"image/webp": ".webp",
	"image/gif":  ".gif",
}

// avatarUploadRoot returns the root directory for the avatar uploads.
func avatarUploadRoot() string {
	if dir := strings.TrimSpace(os.Getenv("AVATAR_UPLOAD_DIR")); dir != "" {
		return dir
	}
	return "uploads/avatars"
}

// avatarPublicBase returns the public base URL for the avatar uploads.
func avatarPublicBase() string {
	if base := strings.TrimRight(strings.TrimSpace(os.Getenv("PUBLIC_URL")), "/"); base != "" {
		return base
	}
	return "http://localhost:8088"
}

// avatarFileFromPath returns a File model from a stored path.
func avatarFileFromPath(stored string) *models.File {
	stored = strings.TrimSpace(stored)
	if stored == "" {
		return nil
	}
	rel := filepath.ToSlash(stored)
	return &models.File{
		ID:   rel,
		Link: avatarPublicBase() + "/uploads/avatars/" + strings.TrimPrefix(rel, "/"),
	}
}

// saveAvatarUpload saves an avatar upload to the filesystem.
func saveAvatarUpload(upload graphql.Upload, kind string, ownerID uuid.UUID) (string, error) {
	if upload.Size <= 0 {
		return "", gqlAPIError("BAD_USER_INPUT", "empty file")
	}
	if upload.Size > maxAvatarBytes {
		return "", gqlAPIError("BAD_USER_INPUT", "file too large (max 5 MiB)")
	}

	ct := strings.ToLower(strings.TrimSpace(upload.ContentType))
	ext, ok := allowedAvatarMIME[ct]
	if !ok {
		return "", gqlAPIError("BAD_USER_INPUT", "unsupported image type (use jpeg, png, webp, or gif)")
	}

	name := uuid.New().String() + ext
	rel := filepath.ToSlash(filepath.Join(kind, ownerID.String(), name))
	abs := filepath.Join(avatarUploadRoot(), kind, ownerID.String(), name)

	if err := os.MkdirAll(filepath.Dir(abs), 0o755); err != nil {
		return "", gqlAPIError("INTERNAL_SERVER_ERROR", "failed to store avatar")
	}

	f, err := os.Create(abs)
	if err != nil {
		return "", gqlAPIError("INTERNAL_SERVER_ERROR", "failed to store avatar")
	}
	defer f.Close()

	written, err := io.Copy(f, upload.File)
	if err != nil {
		_ = os.Remove(abs)
		return "", gqlAPIError("INTERNAL_SERVER_ERROR", "failed to store avatar")
	}
	if written == 0 {
		_ = os.Remove(abs)
		return "", gqlAPIError("BAD_USER_INPUT", "empty file")
	}

	return rel, nil
}

// AvatarsStaticDir is the filesystem root for http.FileServer (/uploads/avatars/...).
func AvatarsStaticDir() string {
	return avatarUploadRoot()
}

// AvatarsStaticURLPrefix is the URL path prefix served by main.
func AvatarsStaticURLPrefix() string {
	return "/uploads/avatars/"
}
