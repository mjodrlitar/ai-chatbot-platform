package utils

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"io"
)

// found on github example and used it for encryption
// https://gist.github.com/donvito/efb2c643b724cf6ff453da84985281f8

// USE KEY FROM .env FILE!!!
func Encrypt(plaintext, key string) (string, error) {

	keyHex, _ := hex.DecodeString(key)
	data := []byte(plaintext)
	block, err := aes.NewCipher(keyHex)
	if err != nil {
		panic(err.Error())
	}

	aesGCM, err := cipher.NewGCM(block)
	if err != nil {
		panic(err.Error())
	}

	nonce := make([]byte, aesGCM.NonceSize())
	if _, err := io.ReadFull(rand.Reader, nonce); err != nil {
		panic(err.Error())
	}

	ciphertext := aesGCM.Seal(nonce, nonce, data, nil)
	return fmt.Sprintf("%x", ciphertext), nil
}

func Decrypt(encryptedText, key string) (string, error) {
	keyHex, _ := hex.DecodeString(key)
	encData, _ := hex.DecodeString(encryptedText)

	block, err := aes.NewCipher(keyHex)
	if err != nil {
		panic(err.Error())
	}

	aesGCM, err := cipher.NewGCM(block)
	if err != nil {
		panic(err.Error())
	}

	nonceSize := aesGCM.NonceSize()
	nonce, ciphertext := encData[:nonceSize], encData[nonceSize:]

	plaintext, err := aesGCM.Open(nil, nonce, ciphertext, nil)

	if err != nil {
		panic(err.Error())
	}

	return fmt.Sprintf("%s", plaintext), nil
}
