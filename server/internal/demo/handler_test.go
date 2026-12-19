package demo

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestGet(t *testing.T) {
	for _, name := range []string{
		"me", "account", "transactions", "pockets",
		"beneficiaries", "funding-sources", "cards", "notifications",
	} {
		t.Run(name, func(t *testing.T) {
			w := httptest.NewRecorder()
			Get(name)(w, httptest.NewRequest(http.MethodGet, "/api/v1/"+name, nil))
			if w.Code != http.StatusOK || w.Header().Get("Content-Type") != "application/json" {
				t.Fatalf("unexpected response: %d %v", w.Code, w.Header())
			}
			var rows []map[string]any
			if name == "me" || name == "account" {
				var item map[string]any
				if err := json.Unmarshal(w.Body.Bytes(), &item); err != nil || len(item) == 0 {
					t.Fatalf("expected an object, got %s", w.Body.String())
				}
			} else if err := json.Unmarshal(w.Body.Bytes(), &rows); err != nil || len(rows) == 0 {
				t.Fatalf("expected a nonempty list, got %s", w.Body.String())
			}
		})
	}
}
