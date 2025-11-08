package handlers

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "fitness-tracker-app/backend/internal/models"
    "fitness-tracker-app/backend/internal/db"
)

// CreateWorkout handles the creation of a new workout
func CreateWorkout(c *gin.Context) {
    var workout models.Workout
    if err := c.ShouldBindJSON(&workout); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    if err := db.CreateWorkout(&workout); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create workout"})
        return
    }

    c.JSON(http.StatusCreated, workout)
}

// GetWorkouts retrieves all workouts for a user
func GetWorkouts(c *gin.Context) {
    userID := c.Param("user_id")
    workouts, err := db.GetWorkoutsByUserID(userID)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to retrieve workouts"})
        return
    }

    c.JSON(http.StatusOK, workouts)
}

// GetWorkout retrieves a specific workout by ID
func GetWorkout(c *gin.Context) {
    workoutID := c.Param("id")
    workout, err := db.GetWorkoutByID(workoutID)
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "Workout not found"})
        return
    }

    c.JSON(http.StatusOK, workout)
}

// DeleteWorkout deletes a workout by ID
func DeleteWorkout(c *gin.Context) {
    workoutID := c.Param("id")
    if err := db.DeleteWorkout(workoutID); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete workout"})
        return
    }

    c.JSON(http.StatusNoContent, nil)
}