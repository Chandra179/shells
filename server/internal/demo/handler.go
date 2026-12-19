// Package demo serves fixed responses for the mobile prototype.
package demo

import (
	"embed"
	"net/http"
)

//go:embed *.json
var fixtures embed.FS

// Get loads a fixed fixture once at route registration.
func Get(name string) http.HandlerFunc {
	body, err := fixtures.ReadFile(name + ".json")
	if err != nil {
		panic(err)
	}
	return func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(body)
	}
}
