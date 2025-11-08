package api

import (
    "github.com/gorilla/mux"
    "net/http"
)

func NewRouter() *mux.Router {
    router := mux.NewRouter()

    // Auth routes
    router.HandleFunc("/auth/register", RegisterHandler).Methods("POST")
    router.HandleFunc("/auth/login", LoginHandler).Methods("POST")

    // Meal routes
    router.HandleFunc("/meals", LogMealHandler).Methods("POST")
    router.HandleFunc("/meals/{id}", GetMealHandler).Methods("GET")

    // Workout routes
    router.HandleFunc("/workouts", LogWorkoutHandler).Methods("POST")
    router.HandleFunc("/workouts/history", GetWorkoutHistoryHandler).Methods("GET")

    return router
}