
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    TableContainer, Table, TableHead, TableBody, TableRow, TableCell, Paper,
    Typography, CircularProgress
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';

const Usertrack = () => {
    const [trackData, setTrackData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTrackData = async () => {
            try {
                const token = localStorage.getItem('accessToken');
                if (!token) {
                    throw new Error('Access token not found');
                }

                // const response = await axios.get('http://164.52.197.111:8000/users/me/track', {
                const response = await axios.get('http://localhost:8000/users/me/track', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                setTrackData(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchTrackData();
    }, []);

    if (loading) {
        return <CircularProgress />;
    }

    if (error) {
        return <Typography color="error">Error: {error.message}</Typography>;
    }

    if (!trackData || trackData.length === 0) {
        return <Typography>No data available</Typography>;
    }

    // Function to format the date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const amOrPm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${day}-${month}-${year} ${hours}:${minutes} ${amOrPm}`;
    };

    return (
        <MainCard title="Asset Data List">
            <TableContainer component={Paper} style={{ maxHeight: '360px', overflowY: 'auto' }}>
                <Table stickyHeader style={{ height: "310px" }}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">Asset Name</TableCell>
                            <TableCell align="center">Tag ID</TableCell>
                            <TableCell align="center">Room</TableCell>
                            <TableCell align="center">Status</TableCell>
                            <TableCell align="center">Modified At</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {trackData.map((data) => (
                            <TableRow key={data.id}>
                                <TableCell align="center">{data.asset_name}</TableCell>
                                <TableCell align="center">{data.real_tag_id}</TableCell>
                                <TableCell align="center">{data.room}</TableCell>
                                <TableCell align="center">{data.status}</TableCell>
                                <TableCell align="center">{formatDate(data.modified_at) || 'Empty'}</TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </MainCard>
    );
};

export default Usertrack;
