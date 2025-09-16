import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement } from 'chart.js';
import { Card, CardContent, Grid, ListItem, ListItemIcon, ListItemText } from '@mui/material'; // Import Material-UI components
Chart.register(ArcElement);
import './Dashboard.css';

const DonutChart = ({ categoryCounts }) => {
  console.log('categoryCounts:', categoryCounts); // Log the received data

  // State to keep track of the hovered segment index
  const [hoveredSegment, setHoveredSegment] = useState(null);

  // Check if categoryCounts is null or undefined
  if (!categoryCounts) {
    return <div>Loading...</div>; // or any other loading indicator
  }

  // Extract category labels and counts from categoryCounts object
  const labels = Object.keys(categoryCounts);
  const data = Object.values(categoryCounts);

  console.log('labels:', labels); // Log the extracted labels
  console.log('data:', data); // Log the extracted data

  // Define chart data
  const chartData = {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Render legend labels with counts
  const legendItems = labels.map((label, index) => (
    <ListItem key={index}>
      <ListItemIcon>
        <div style={{ backgroundColor: chartData.datasets[0].backgroundColor[index], width: '10px', height: '10px', borderRadius: '50%', marginRight: '10px' }}></div>
      </ListItemIcon>
      <ListItemText primary={`${label}: ${data[index]}`} />
    </ListItem>
  ));

  // Split legend items into two rows
  const splitIndex = Math.ceil(legendItems.length / 2);
  const firstRow = legendItems.slice(0, splitIndex);
  const secondRow = legendItems.slice(splitIndex);

  // Function to handle segment hover
  const handleSegmentHover = (event, segments) => {
    if (segments.length > 0) {
      setHoveredSegment(segments[0].index);
    } else {
      setHoveredSegment(null);
    }
  };

  return (
    <Card style={{ maxWidth: '800px', margin: 'auto' }}>
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Grid container direction="column" spacing={1}>
              {firstRow}
            </Grid>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Grid container direction="column" spacing={1}>
            {secondRow}
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className='donut'>
                <Doughnut
                  data={chartData}
                  onHover={handleSegmentHover}
                  style={{ height: '800px', width: '50%' }}
                  options={{
                    plugins: {
                      tooltip: true, 
                      hover: {
                        mode: null 
                      }
                    },
                    elements: {
                      arc: {
                        borderWidth: 1,
                        hoverBorderWidth: 4,
                        borderColor: (context) => {
                          return context.dataIndex === hoveredSegment ? 'rgba(0, 0, 0, 1)' : 'rgba(0, 0, 0, 0)';
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

DonutChart.propTypes = {
  categoryCounts: PropTypes.object,
};

export default DonutChart;
