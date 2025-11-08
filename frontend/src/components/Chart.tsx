import React from 'react';
import { View, Text } from 'react-native';
import { VictoryChart, VictoryLine, VictoryAxis } from 'victory-native';

interface ChartProps {
  data: { x: number; y: number }[];
  title: string;
}

const Chart: React.FC<ChartProps> = ({ data, title }) => {
  return (
    <View>
      <Text>{title}</Text>
      <VictoryChart>
        <VictoryAxis
          label="Days"
          style={{
            axisLabel: { padding: 30 },
          }}
        />
        <VictoryAxis
          dependentAxis
          label="Calories"
          style={{
            axisLabel: { padding: 40 },
          }}
        />
        <VictoryLine
          data={data}
          style={{
            data: { stroke: '#c43a31' },
          }}
        />
      </VictoryChart>
    </View>
  );
};

export default Chart;