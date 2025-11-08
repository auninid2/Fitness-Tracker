package models

import (
	"time"
)

type Workout struct {
	ID        int       `json:"id" gorm:"primaryKey"`
	UserID    int       `json:"user_id" gorm:"not null"`
	Exercise  string    `json:"exercise" gorm:"not null"`
	Sets      int       `json:"sets" gorm:"not null"`
	Reps      int       `json:"reps" gorm:"not null"`
	Weight    float64   `json:"weight" gorm:"not null"`
	Date      time.Time `json:"date" gorm:"not null"`
}