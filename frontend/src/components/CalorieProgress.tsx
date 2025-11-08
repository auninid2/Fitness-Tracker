import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CalorieProgressProps {
  consumed: number;
  goal: number;
}

const CalorieProgress: React.FC<CalorieProgressProps> = ({ consumed, goal }) => {
  const remaining = goal - consumed;
  const progressPercentage = Math.min((consumed / goal) * 100, 100);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calorie Progress</Text>
      <Text style={styles.progressText}>
        {consumed} / {goal} calories
      </Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
      </View>
      <Text style={styles.remainingText}>
        {remaining} calories remaining
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 16,
    marginBottom: 8,
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#76c7c0',
  },
  remainingText: {
    fontSize: 16,
    color: '#555',
  },
});

export default CalorieProgress;