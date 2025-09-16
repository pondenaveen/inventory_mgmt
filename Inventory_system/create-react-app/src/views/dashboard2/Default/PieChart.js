// PieChart.js

import React from 'react';
import PropTypes from 'prop-types';
import Chart from 'react-apexcharts';

const PieChart = ({ categoryCounts }) => {
  const chartOptions = {
    labels: Object.keys(categoryCounts),
    colors: ['#FF9F00', '#36A2EB', '#4BC0C0'], // Define colors for each category
    dataLabels: {
      formatter: function (val, opts) {
        const name = opts.w.globals.labels[opts.seriesIndex];
        const count = categoryCounts[name];
        return count;
      },
      style: {
        fontSize: '16px', // Adjust the font size as needed
        fontWeight: 'bold', // Add bold style if desired
      },
    },
  };

  const chartSeries = Object.values(categoryCounts);

  return <Chart options={chartOptions} series={chartSeries} type="pie" height={350} />;
};

PieChart.propTypes = {
  categoryCounts: PropTypes.object.isRequired,
};

export default PieChart;
