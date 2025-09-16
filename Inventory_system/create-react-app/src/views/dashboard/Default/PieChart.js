// PieChart.js

import React from 'react';
import PropTypes from 'prop-types';
import Chart from 'react-apexcharts';

const PieChart = ({ categoryCounts }) => {
  const chartOptions = {
    labels: Object.keys(categoryCounts),
    colors: ["#377B2B", "#FDBB2F", "#F47A1F","#7AC142", "#007CC3", "#00529B", "#bd7ebe", "#ffb55a", "#ffee65" ], // Define colors for each category
    // dataLabels: {
    //   formatter: function (val, opts) {
    //     const name = opts.w.globals.labels[opts.seriesIndex];
    //     const count = categoryCounts[name];
    //     return count;
    //   },
    //   // style: {
    //   //   fontSize: '16px', // Adjust the font size as needed
    //   //   fontWeight: 'bold', // Add bold style if desired
    //   // },
    // },
  };

  const chartSeries = Object.values(categoryCounts);

  return <Chart options={chartOptions} series={chartSeries} type="pie" height={350} />;
};

PieChart.propTypes = {
  categoryCounts: PropTypes.object.isRequired,
};

export default PieChart;
