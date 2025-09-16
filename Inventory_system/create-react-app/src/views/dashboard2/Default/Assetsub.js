import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CardContent, Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import axios from 'axios';
import batteryFullImage from './battery_full.png';
import batteryLowImage from './battery_low.png';

const Assetsub = ({ isLoading, onLogout }) => {
    const [batteryStatus, setBatteryStatus] = useState(null);

    useEffect(() => {
        const fetchBatteryStatus = async () => {
            const token = localStorage.getItem('accessToken');

            if (!token) {
                onLogout();
                return;
            }

            try {
                const response = await axios.get('http://localhost:8000/users/me/notification', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                console.log('Response:', response.data);

                if (response.data.length > 0) {
                    const { battery_status } = response.data[0];
                    console.log('Battery Status:', battery_status);
                    setBatteryStatus(battery_status);
                } else {
                    console.error('Empty response data array.');
                }
            } catch (error) {
                if (error.response && error.response.status === 401) {
                    onLogout();
                }
                console.error('Error fetching battery status:', error);
            }
        };

        fetchBatteryStatus();
    }, [onLogout]);

    const getBatteryImage = () => {
        return batteryStatus === 'Normal' ? batteryFullImage : batteryLowImage;
    };

    return (
        <MainCard title="Tag Battery Status">
            <CardContent>
                <Grid container justifyContent="center" alignItems="center" style={{ height: '100%' }}>
                    {isLoading || batteryStatus === null ? (
                        <Typography align="center">Loading...</Typography>
                    ) : (
                        <Grid container alignItems="center" justifyContent="center" spacing={2}>
                            <Grid item>
                                <img src={getBatteryImage()} alt="Battery Status" style={{ height: '200px', width: '400px' }} />
                            </Grid>
                            
                        </Grid>
                    )}
                </Grid>
            </CardContent>
        </MainCard>
    );
};

Assetsub.propTypes = {
    isLoading: PropTypes.bool,
    onLogout: PropTypes.func.isRequired,
};

export default Assetsub;
