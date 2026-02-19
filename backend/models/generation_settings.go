package models

type GenerationSettings struct {
	TokenMaximum uint16
	Temperature  float32
	ContextSize  uint32
	BelongsTo    User
	Provider     Provider
}
