import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import { Box, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import SkeletonInactiveCard from 'ui-component/cards/Skeleton/InactiveCard';
import api from './../../../api.js';

const CardWrapper = styled(MainCard)(() => ({
    backgroundColor: '#3C00B4',
    color: 'white',
    overflow: 'hidden',
    position: 'relative',
    height: 150,
    boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.2)',
}));

const Subcategory = ({ isLoading }) => {
    const [subcategories, setSubcategories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/asset/sub_category/count'); // Replace with your API endpoint
                setSubcategories(response.data);
            } catch (error) {
                console.error('Error fetching subcategories:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <>
            {isLoading ? (
                <SkeletonInactiveCard />
            ) : (
                <CardWrapper border={false} content={false}>
                    <Box sx={{ p: 2.25 }}>
                        <Grid container spacing={2}>
                            {Object.entries(subcategories).map(([subcategory, count], index) => (
                                <Grid item xs={3} key={index}>
                                    <Box display="flex" flexDirection="column" alignItems="center">
                                        <Typography style={{ color: 'white', fontSize: '0.8rem', fontWeight: 500 }}>
                                            {subcategory.replace('_', ' ')}
                                        </Typography>
                                        <Typography sx={{ textAlign: 'center', fontSize: '22px', fontWeight: 500, mb: 1 }}>
                                            {count}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </CardWrapper>
            )}
        </>
    );
};

Subcategory.propTypes = {
    isLoading: PropTypes.bool,
};

export default Subcategory;
