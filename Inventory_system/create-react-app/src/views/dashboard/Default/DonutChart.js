import React from 'react';
import PropTypes from 'prop-types';
import Chart from 'react-apexcharts';
 
const DonutChart = ({ categoryCounts }) => {
  const chartOptions = {
    labels: Object.keys(categoryCounts),
    colors: ["#377B2B", "#FDBB2F", "#F47A1F", "#7AC142", "#007CC3", "#00529B", "#bd7ebe", "#ffb55a", "#ffee65"],
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
        },
      },
    },
    dataLabels: {
      enabled: false, // Disable data labels
      formatter: function (val, opts) {
        const name = opts.w.globals.labels[opts.seriesIndex];
        const count = categoryCounts[name];
        return `${count}`;
      },
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
      },
    },
  };
 
  const chartSeries = Object.values(categoryCounts);
 
  return <Chart options={chartOptions} series={chartSeries} type="donut" height={200} />;
};
 
DonutChart.propTypes = {
  categoryCounts: PropTypes.object.isRequired,
};
 
export default DonutChart;