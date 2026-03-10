package models

type GenerationSettings struct {
	TokenMaximum uint32
	Temperature  float32
	ContextSize  uint32
	BelongsTo    User
	Provider     Provider
}
