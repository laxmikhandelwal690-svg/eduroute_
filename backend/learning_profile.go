package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type studentLearningProfile struct {
	ClassName        string   `json:"className"`
	Board            string   `json:"board,omitempty"`
	Stream           string   `json:"stream,omitempty"`
	FavoriteSubjects []string `json:"favoriteSubjects"`
	PinnedFeatures   []string `json:"pinnedFeatures"`
	UpdatedAt        string   `json:"updatedAt"`
}

var validStudentClasses = func() map[string]int {
	classes := map[string]int{"Nursery": 0, "LKG": 0, "UKG": 0}
	for i := 1; i <= 12; i++ {
		classes["Class "+strconv.Itoa(i)] = i
	}
	return classes
}()

func cleanLearningLabels(items []string, maxItems int) []string {
	if len(items) > maxItems {
		items = items[:maxItems]
	}
	clean := make([]string, 0, len(items))
	seen := make(map[string]bool)
	for _, item := range items {
		item = strings.TrimSpace(item)
		if item == "" || len(item) > 80 || seen[item] {
			continue
		}
		seen[item] = true
		clean = append(clean, item)
	}
	return clean
}

func (s *Server) studentLearningProfile(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.requireAuth(w, r)
	if !ok {
		return
	}
	if claims.Role != "student" {
		failure(w, http.StatusForbidden, "Student account required")
		return
	}

	switch r.Method {
	case http.MethodGet:
		var raw []byte
		err := s.db.QueryRow("SELECT profile_json FROM student_learning_profiles WHERE user_id = ? LIMIT 1", claims.ID).Scan(&raw)
		if err != nil {
			if err == sql.ErrNoRows {
				success(w, http.StatusOK, nil)
				return
			}
			failure(w, http.StatusInternalServerError, "Unable to load learning profile")
			return
		}
		var profile studentLearningProfile
		if err := json.Unmarshal(raw, &profile); err != nil {
			failure(w, http.StatusInternalServerError, "Stored learning profile is invalid")
			return
		}
		success(w, http.StatusOK, profile)
	case http.MethodPut:
		r.Body = http.MaxBytesReader(w, r.Body, 32<<10)
		var profile studentLearningProfile
		if err := json.NewDecoder(r.Body).Decode(&profile); err != nil {
			failure(w, http.StatusBadRequest, "Invalid learning profile payload")
			return
		}
		classNumber, valid := validStudentClasses[profile.ClassName]
		if !valid {
			failure(w, http.StatusBadRequest, "Choose a supported class from Nursery through Class 12")
			return
		}
		profile.Board = strings.TrimSpace(profile.Board)
		profile.Stream = strings.TrimSpace(profile.Stream)
		if classNumber >= 9 && !map[string]bool{"CBSE": true, "ICSE": true, "State Board": true, "Other / International": true}[profile.Board] {
			failure(w, http.StatusBadRequest, "Choose a supported education board")
			return
		}
		if classNumber >= 11 && !map[string]bool{"Science (PCM)": true, "Science (PCB)": true, "Commerce": true, "Arts/Humanities": true}[profile.Stream] {
			failure(w, http.StatusBadRequest, "Choose a supported Class 11–12 stream")
			return
		}
		if classNumber < 9 {
			profile.Board = ""
		}
		if classNumber < 11 {
			profile.Stream = ""
		}
		profile.FavoriteSubjects = cleanLearningLabels(profile.FavoriteSubjects, 20)
		profile.PinnedFeatures = cleanLearningLabels(profile.PinnedFeatures, 20)
		profile.UpdatedAt = time.Now().UTC().Format(time.RFC3339)
		encoded, err := json.Marshal(profile)
		if err != nil {
			failure(w, http.StatusBadRequest, "Could not encode learning profile")
			return
		}
		_, err = s.db.Exec("INSERT INTO student_learning_profiles (user_id, profile_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE profile_json = VALUES(profile_json)", claims.ID, encoded)
		if err != nil {
			failure(w, http.StatusInternalServerError, "Unable to save learning profile")
			return
		}
		success(w, http.StatusOK, profile)
	default:
		w.Header().Set("Allow", "GET, PUT")
		failure(w, http.StatusMethodNotAllowed, "Method not allowed")
	}
}
