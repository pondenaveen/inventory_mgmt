import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import Chart from 'react-apexcharts';
import SkeletonTotalGrowthBarChart from 'ui-component/cards/Skeleton/TotalGrowthBarChart';
import api from './../../../api.js';
import { useTheme } from '@mui/material/styles';

const TotalGrowthBarChart = ({ isLoading }) => {
  const [data, setData] = useState({});
  const theme = useTheme();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/tracks/count/');
        const { active_assets, moved_out_assets, out_of_zone } = response.data;
        setData({ active_assets, moved_out_assets, out_of_zone });
      } catch (error) {
        console.error('Error fetching chart data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {isLoading ? (
        <SkeletonTotalGrowthBarChart />
      ) : (
        <MainCard>
          <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
              <Grid container alignItems="center" justifyContent="space-between">
                <Grid item>
                  <Grid container direction="column" spacing={1}>
                    <Grid item>
                      <Typography variant="h3">Alerts By Status</Typography>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Chart
                options={{
                  xaxis: {
                    categories: ['Active Assets', 'Moved Out Assets', 'Out of Zone'],
                    labels: {
                      style: {
                        colors: theme.palette.text.primary,
                      },
                    },
                  },
                  colors: [theme.palette.primary.main, theme.palette.secondary.main, theme.palette.error.main],
                }}
                series={[{ name: 'Count', data: [data.active_assets, data.moved_out_assets, data.out_of_zone] }]}
                type="bar"
                height={475}
              />
            </Grid>
          </Grid>
        </MainCard>
      )}
    </>
  );
};

TotalGrowthBarChart.propTypes = {
  isLoading: PropTypes.bool,
};

export default TotalGrowthBarChart;
