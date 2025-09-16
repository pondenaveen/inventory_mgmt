import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell  // Import Cell from recharts
} from 'recharts';

const BarGraph = ({ categoryCounts }) => {
  // Prepare data for the bar chart
  const data = Object.entries(categoryCounts).map(([name, count]) => ({
    name,
    count,
  }));

  // Define an array of colors for each category
  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#a4de6c', '#83a6ed', '#8dd1e1'];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
        {/* Remove CartesianGrid to eliminate grid lines */}
        <XAxis dataKey="name" label={{ value: 'Categories', position: 'insideBottom', offset: -5 }} />
        <YAxis label={{ value: 'Count', angle: -90, position: 'insideLeft' }} />
        <Tooltip />

        {/* Use one Bar component to render all bars with different colors */}
        <Bar dataKey="count">
          {data.map((entry, index) => (
            // Use the Cell component from Recharts for coloring each bar
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarGraph;
