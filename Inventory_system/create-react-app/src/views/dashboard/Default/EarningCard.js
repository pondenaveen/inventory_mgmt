import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, useTheme } from '@mui/material/styles';
import { Box, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import SkeletonEarningCard from 'ui-component/cards/Skeleton/EarningCard';
import api from './../../../api.js';
import Asset from './asseticon.png';


const CardWrapper = styled(MainCard)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.dark,
  color: '#fff',
  overflow: 'hidden',
  position: 'relative',
  height: 150,
  
  boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.2)',
}));

const AssetImage = styled('img')(({ theme }) => ({
  width: 100,
  height: 100,
  marginRight: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    width: 40,
    height: 40,
   
  },
}));

const EarningCard = ({ isLoading }) => {
  const theme = useTheme();
  const [assetCount, setAssetCount] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAssetCount = async () => {
      try {
        const response = await api.get('tracks/count/');
        setAssetCount(response.data.total_assets);
      } catch (error) {
        console.error('Error fetching asset count:', error);
        setError(error.message); // Set error state with the error message
      }
    };

    fetchAssetCount();

    const intervalId = setInterval(fetchAssetCount, 1000); // Refresh the data every 60 seconds

    return () => clearInterval(intervalId); // Clear the interval on component unmount
  }, []);

  // Get current date and time
  // const currentDate = new Date().toLocaleString();

  return (
    <>
      {isLoading ? (
        <SkeletonEarningCard />
      ) : (
        <CardWrapper border={false} content={false}>
          <Box sx={{ p: 2.25 }}>
            <Grid container alignItems="center">
              <Grid item>
                <AssetImage src={Asset} alt="Asset" />
              </Grid>
              <Grid item>
                {error ? (
                  <Typography variant="body1" color="error">
                    Error: {error}
                  </Typography>
                ) : (
                  <>
                    <span style={{ color: 'gray', fontSize: '20px' }}>Total Assets</span>
                    <Typography sx={{
                      textAlign: 'center', fontSize: '70px',
                      fontWeight: 500, mb: 1,
                      mt: 3, ml: 2, color: 'black'
                    }}>
                      {assetCount}
                    </Typography>

                    <Typography
                      sx={{
                        // marginTop: '5px',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        color: theme.palette.secondary[200],
                      }}
                    >
                    </Typography>
                  </>
                )}
              </Grid>
            </Grid>
          </Box>
          {/* Footer
          <Box sx={{ p: 2.25, textAlign: 'start' }}>
            <span style={{
              paddingTop: '20px',
              paddingBottom: '20px',
              // paddingLeft: '5px',
              // paddingRight: '5px',
              color: 'gray'
            }}>
              <b>Last updated at:</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              &nbsp;&nbsp;{currentDate}</span>
          </Box> */}

        </CardWrapper>
      )}
    </>
  );
};

EarningCard.propTypes = {
  isLoading: PropTypes.bool,
};

export default EarningCard;
