import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CardContent, Grid, Typography, Box } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import api from './../../../api.js';
import BarGraph from './Bargrpah';
import { format } from 'date-fns'; // Import date-fns for date formatting

const Assetsub = ({ isLoading, selectedOption }) => {
  const [categoryCounts, setCategoryCounts] = useState({
    in_zone_mobile: 0,
    in_zone_tab: 0,
    in_zone_laptop: 0,
    in_zone_Mini_PC: 0,
    in_zone_Switch: 0,
  });

  const [lastUpdated, setLastUpdated] = useState(null); // State for last updated timestamp

  useEffect(() => {
    const fetchData = async () => {
      try {
        let endpoint = '/tracks/count/';
        if (selectedOption === 'yesterday') {
          endpoint = '/tracks/yesterday';
        } else if (selectedOption === 'today') {
          endpoint = '/tracks/count/';
        }

        const response = await api.get(endpoint);
        const filteredCounts = {
          in_zone_mobile: response.data.in_zone_mobile || 0,
          in_zone_tab: response.data.in_zone_tab || 0,
          in_zone_laptop: response.data.in_zone_laptop || 0,
          in_zone_Mini_PC: response.data.in_zone_Mini_PC || 0,
          in_zone_Switch: response.data.in_zone_Switch || 0,
        };

        setCategoryCounts(filteredCounts);

        // Set the last updated time to current date and time
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Error fetching category counts:', error);
      }
    };

    fetchData();

    const intervalId = setInterval(fetchData, 60000); // Refresh the data every 60 seconds

    return () => clearInterval(intervalId); // Clear the interval on component unmount
  }, [selectedOption]);

  // Rename categories for display
  const renamedCategoryCounts = {
    Mobiles: categoryCounts.in_zone_mobile,
    Tabs: categoryCounts.in_zone_tab,
    Laptop: categoryCounts.in_zone_laptop,
    Mini_PC: categoryCounts.in_zone_Mini_PC,
    Switch: categoryCounts.in_zone_Switch,
  };

  // Format the last updated time
  const formattedLastUpdated = lastUpdated
    ? format(lastUpdated, 'dd/MM/yyyy, h:mm:ss a') // Updated format
    : '';

  return (
    <MainCard content={false}>
      <CardContent>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              width="100%"
              position="relative"
            >
              <Typography variant="h4" component="span">
                In Zone Sub Category
              </Typography>
              {lastUpdated && (
                <Typography
                  variant="subtitle2"
                  color="textSecondary"
                  component="span"
                  style={{
                    fontWeight: 'bold',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                  }}
                >
                  Last updated at: {formattedLastUpdated}
                </Typography>
              )}
            </Box>
          </Grid>
          <Grid item xs={12}>
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <BarGraph categoryCounts={renamedCategoryCounts} />
            )}
          </Grid>
        </Grid>
      </CardContent>
    </MainCard>
  );
};

Assetsub.propTypes = {
  isLoading: PropTypes.bool,
  selectedOption: PropTypes.string,
};

export default Assetsub;
