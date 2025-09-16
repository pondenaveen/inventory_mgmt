import React from 'react';
import PropTypes from 'prop-types';
import { CardContent, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';

const PopularCard = ({ isLoading }) => {
  // Static data for the "In-zone Assets" category
  const categoryCount = 25; // Example static count

  return (
    <MainCard content={false}>
      <CardContent>
        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item xs={12}>
            <Typography variant="h4">Alert Status</Typography>
          </Grid>
          {isLoading ? (
            <Grid item xs={12}>
              <div>Loading...</div>
            </Grid>
          ) : (
            <Grid item xs={12} md={6}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#32CD32',
                  color: '#fff',
                  padding: '20px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  height:'150px'

                }}
              >
                <Typography variant="h5" style={{ marginBottom: '10px' }}>{categoryCount}</Typography>
                <Typography variant="h6">In-zone Assets</Typography>
              </div>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </MainCard>
  );
};

PopularCard.propTypes = {
  isLoading: PropTypes.bool,
};

export default PopularCard;
