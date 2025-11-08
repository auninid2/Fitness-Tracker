package handlers

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"fitness-tracker-app/backend/internal/models"
	"fitness-tracker-app/backend/internal/db"
)

// AddMeal handles the addition of a new meal
func AddMeal(c *gin.Context) {
	var meal models.Meal
	if err := c.ShouldBindJSON(&meal); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := db.CreateMeal(&meal); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not create meal"})
		return
	}

	c.JSON(http.StatusCreated, meal)
}

// GetMeals retrieves all meals for a user
func GetMeals(c *gin.Context) {
	userID := c.Param("userId")
	meals, err := db.GetMealsByUserID(userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve meals"})
		return
	}

	c.JSON(http.StatusOK, meals)
}

// DeleteMeal handles the deletion of a meal
func DeleteMeal(c *gin.Context) {
	mealID := c.Param("mealId")
	if err := db.DeleteMeal(mealID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not delete meal"})
		return
	}

	c.JSON(http.StatusNoContent, nil)
}