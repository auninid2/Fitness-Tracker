import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import axios from '../api/client';

const AddMeal = () => {
  const [mealName, setMealName] = useState('');
  const [calories, setCalories] = useState('');
  const [macros, setMacros] = useState('');

  const handleAddMeal = async () => {
    try {
      const response = await axios.post('/meals', {
        name: mealName,
        calories: parseInt(calories),
        macros: macros.split(',').map(macro => macro.trim()),
      });
      console.log('Meal added:', response.data);
      setMealName('');
      setCalories('');
      setMacros('');
    } catch (error) {
      console.error('Error adding meal:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Meal</Text>
      <TextInput
        style={styles.input}
        placeholder="Meal Name"
        value={mealName}
        onChangeText={setMealName}
      />
      <TextInput
        style={styles.input}
        placeholder="Calories"
        value={calories}
        keyboardType="numeric"
        onChangeText={setCalories}
      />
      <TextInput
        style={styles.input}
        placeholder="Macros (e.g., Protein, Carbs, Fat)"
        value={macros}
        onChangeText={setMacros}
      />
      <Button title="Add Meal" onPress={handleAddMeal} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
});

export default AddMeal;