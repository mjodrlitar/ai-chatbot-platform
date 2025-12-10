package utils

import (
	"github.com/alexedwards/argon2id"
)

// its good to see a NORMAL module for
// award-granded hash algo

// use this variable when creating
// and comparing passwords
var HashPasswordParams = &argon2id.Params{
	// for optimization we will override
	// original params of module
	// (as it minimum recommended)
	Memory:      20 * 1024,
	Iterations:  2,
	Parallelism: 1,
	SaltLength:  16,
	KeyLength:   32,
}

// also check: https://github.com/alexedwards/argon2id
