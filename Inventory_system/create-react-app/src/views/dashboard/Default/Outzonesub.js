import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CardContent, Grid, Typography, Box } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import BarGraph from './Bargrpah';
import api from './../../../api.js';
import { format } from 'date-fns'; // Import date-fns for date formatting

const Outzonesub = ({ isLoading, selectedOption }) => {
    const [categoryCounts, setCategoryCounts] = useState({
        out_zone_mobile: 0,
        out_zone_tab: 0,
        out_zone_laptop: 0,
        out_zone_mini_pc: 0,
        out_zone_switch: 0,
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
                    out_zone_mobile: response.data.out_zone_mobile || 0,
                    out_zone_tab: response.data.out_zone_tab || 0,
                    out_zone_laptop: response.data.out_zone_laptop || 0,
                    out_zone_mini_pc: response.data.out_zone_mini_pc || 0,
                    out_zone_switch: response.data.out_zone_switch || 0,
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
        Mobiles: categoryCounts.out_zone_mobile,
        Tabs: categoryCounts.out_zone_tab,
        Laptop: categoryCounts.out_zone_laptop,
        Mini_PC: categoryCounts.out_zone_mini_pc,
        Switch: categoryCounts.out_zone_switch,
    };

    // Format the last updated time
    const formattedLastUpdated = lastUpdated
        ? format(lastUpdated, 'dd/MM/yyyy, h:mm:ss a') // Updated format
        : '';

    return (
        <MainCard content={false}>
            <CardContent>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            position="relative"
                        >
                            <Typography variant="h4">Out Of Zone Sub Category</Typography>
                            {lastUpdated && (
                                <Typography
                                    variant="subtitle2"
                                    color="textSecondary"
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

Outzonesub.propTypes = {
    isLoading: PropTypes.bool,
    selectedOption: PropTypes.string, // Add PropTypes for selectedOption
};

export default Outzonesub;
