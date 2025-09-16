import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CardContent, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import DonutChart from './DonutChart'; // Import DonutChart component
import api from './../../../api.js';

const PopularCard = ({ isLoading }) => {
  const [categoryCounts, setCategoryCounts] = useState({ out_of_zone: 0, moved_out_assets: 0, inzone_assets: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // console.log('Fetching notifications...');
        const response = await api.get('/tracks/count/');
        const filteredCounts = {
          out_of_zone: response.data.out_of_zone || 0,
          moved_out_assets: response.data.moved_out_assets || 0,
          inzone_assets: response.data.inzone_assets || 0
        };

        setCategoryCounts(filteredCounts);
      } catch (error) {
        console.error('Error fetching category counts:', error);
      }
    };

    fetchData();
    const intervalId = setInterval(fetchData, 1000); // Refresh the data every 60 seconds

    return () => clearInterval(intervalId); // Clear the interval on component unmount
  }, []);

  // Rename categories for display
  const renamedCategoryCounts = {
    "Out-of-Zone": categoryCounts.out_of_zone,
    "Moved Out Assets": categoryCounts.moved_out_assets,
    "In-zone Assets": categoryCounts.inzone_assets
  };

  return (
    <MainCard content={false}>
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="h4">Alert Status</Typography>
          </Grid>
          <Grid item xs={12}>
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <DonutChart categoryCounts={renamedCategoryCounts} />
            )}
          </Grid>
        </Grid>
      </CardContent>
    </MainCard>
  );
};

PopularCard.propTypes = {
  isLoading: PropTypes.bool,
};

export default PopularCard;
