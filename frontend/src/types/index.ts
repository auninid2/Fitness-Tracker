export type User = {
  id: string;
  username: string;
  email: string;
  createdAt: string;
};

export type Meal = {
  id: string;
  name: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  createdAt: string;
};

export type CalorieGoal = {
  id: string;
  userId: string;
  dailyGoal: number;
  createdAt: string;
};

export type Workout = {
  id: string;
  exerciseName: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
};