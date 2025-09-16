import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, useTheme } from '@mui/material/styles';
import { Box, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import SkeletonInactiveCard from 'ui-component/cards/Skeleton/InactiveCard';
import api from './../../../api.js';
import Asset from './inactiveTag.png';

const CardWrapper = styled(MainCard)(() => ({
    backgroundColor: '#3C00B4',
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
    marginRight: theme.spacing(2), // Add spacing between the image and count
    [theme.breakpoints.down('sm')]: {
        width: 40,
        height: 40,
    },
}));

const Unregister = ({ isLoading }) => {
    const theme = useTheme();
    const [assetCount, setAssetCount] = useState(null);

    useEffect(() => {
        const fetchAssetCount = async () => {
            try {
                const response = await api.get('/tracks/count/');
                setAssetCount(response.data.remaining_assets);
            } catch (error) {
                console.error('Error fetching asset count:', error);
            }
        };

        fetchAssetCount();
    }, []);

    // Get current date and time
    const currentDate = new Date().toLocaleString();

    return (
        <>
            {isLoading ? (
                <SkeletonInactiveCard />
            ) : (
                <CardWrapper border={false} content={false}>
                    <Box sx={{ p: 2.25 }}> {/* Adjust the padding */}
                        <Grid container alignItems="center" >
                            <Grid item>
                                <AssetImage src={Asset} alt="Asset" />
                            </Grid>
                            <Grid item>
                                <span style={{ color: 'gray', fontSize: '20px' }}>Unregistered Assets</span>
                                <Typography sx={{ textAlign: 'center', fontSize: '60px', fontWeight: 500, mb: 1 }}>
                                    {assetCount}
                                </Typography>
                                <Typography style={{ color: 'white' }}
                                    sx={{
                                        marginTop: '5px',
                                        fontSize: '0.8rem',
                                        fontWeight: 500,
                                        color: theme.palette.secondary[200],
                                    }}
                                >

                                </Typography>
                            </Grid>
                        </Grid>
                    </Box>

                    {/* Footer */}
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
                    </Box>
                </CardWrapper>
            )}
        </>
    );
};

Unregister.propTypes = {
    isLoading: PropTypes.bool,
};

export default Unregister;

