import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import axios from '../api/client';
import CalorieProgress from '../components/CalorieProgress';
import Chart from '../components/Chart';

const Dashboard = () => {
  const [calories, setCalories] = useState({ consumed: 0, remaining: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchCalorieData = async () => {
      try {
        const response = await axios.get('/calories/today'); 
        setCalories(response.data);
      } catch (error) {
        console.error('Error fetching calorie data:', error);
      }
    };

    const fetchChartData = async () => {
      try {
        const response = await axios.get('/calories/history');
        setChartData(response.data);
      } catch (error) {
        console.error('Error fetching chart data:', error);
      }
    };

    fetchCalorieData();
    fetchChartData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <CalorieProgress consumed={calories.consumed} remaining={calories.remaining} />
      <Chart data={chartData} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Dashboard;