import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, useTheme } from '@mui/material/styles';
import { Box, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import SkeletonTotalOrderCard from 'ui-component/cards/Skeleton/EarningCard';
import api from './../../../api.js';
import Asset from './alert.png';

const CardWrapper = styled(MainCard)(() => ({
  backgroundColor: 'rgb(68, 68, 255)',
  color: 'white',
  overflow: 'hidden',
  position: 'relative',
  // maxWidth: 400,
  height: 150,
  boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.2)',
}));

const AssetImage = styled('img')(({ theme }) => ({
  // borderRadius: '50%',
  width: 50,
  height: 50,
  marginRight: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    width: 40,
    height: 40,
  },
}));

const TotalOrderLineChartCard = ({ isLoading }) => {
  const theme = useTheme();
  const [assetCount, setAssetCount] = useState(null);

  useEffect(() => {
    const fetchAssetCount = async () => {
      try {
        const response = await api.get('/asset/total/count');
        setAssetCount(response.data.total_asset_count);
      } catch (error) {
        console.error('Error fetching asset count:', error);
      }
    };

    fetchAssetCount();
  }, []);

  return (
    <>
      {isLoading ? (
        <SkeletonTotalOrderCard />
      ) : (
        <CardWrapper border={false} content={false}>
          <Box sx={{ p: 2.25 }}> {/* Adjust the padding */}
            <Grid container alignItems="center" spacing={20}>
              <Grid item>
                <AssetImage src={Asset} alt="Asset" />
              </Grid>
              <Grid item>
                <Typography sx={{ textAlign: 'center', fontSize: '60px', fontWeight: 500, mb: 1 }}>
                  {assetCount}
                </Typography>
                <Typography style={{ color: 'white' }}
                  sx={{
                    marginTop: '5px',
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: theme.palette.secondary[200],
                  }}
                >
                  Notification
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </CardWrapper>
      )}
    </>
  );
};

TotalOrderLineChartCard.propTypes = {
  isLoading: PropTypes.bool,
};

export default TotalOrderLineChartCard;
