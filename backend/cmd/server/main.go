package main

import (
    "log"
    "net/http"
    "github.com/gorilla/mux"
    "github.com/joho/godotenv"
    "os"
    "fitness-tracker-app/backend/internal/db"
    "fitness-tracker-app/backend/internal/api/router"
)

func main() {
    // Load environment variables from .env file
    err := godotenv.Load()
    if err != nil {
        log.Fatal("Error loading .env file")
    }

    // Initialize database connection
    db.Connect()

    // Set up the router
    r := mux.NewRouter()
    router.SetupRoutes(r)

    // Start the server
    port := os.Getenv("PORT")
    if port == "" {
        port = "8080" // Default port
    }
    log.Printf("Server is running on port %s", port)
    if err := http.ListenAndServe(":"+port, r); err != nil {
        log.Fatal(err)
    }
}