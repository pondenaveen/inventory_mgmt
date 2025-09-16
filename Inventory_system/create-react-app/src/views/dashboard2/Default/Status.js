
import React, { useEffect, useState } from 'react';
import { CardContent, Typography, Grid } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import axios from 'axios';

import inZoneImage from './In-zone.gif';
import outOfZoneImage from './Out-Zone.gif';
import movedOutImage from './mv2.gif';
import defaultImage from './asset.png';

const Status = ({ selectedTag, onLogout }) => {
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotification = async () => {
      const token = localStorage.getItem('accessToken');

      if (!token) {
        onLogout();
        return;
      }

      try {
        // const response = await axios.get('http://164.52.197.111:8000/users/me/notification', {
        const response = await axios.get('http://localhost:8000/users/me/notification', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data) {
          const filteredNotification = response.data.find(item => item.real_tag_id === selectedTag);
          setNotification(filteredNotification || null);
        } else {
          setNotification(null);
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          onLogout();
        }
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotification();
  }, [selectedTag, onLogout]);

  if (loading) {
    return <Typography align="center">Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error" align="center">Error fetching data</Typography>;
  }

  if (!notification) {
    return <Typography align="center">No notifications available</Typography>;
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'In-zone':
        return { borderColor: '#2e7d32', boxShadow: '0px 0px 10px #2e7d32' };
      case 'Out-of-zone':
        return { borderColor: '#d32f2f', boxShadow: '0px 0px 10px #d32f2f' };
      case 'Moved-out':
        return { borderColor: '#fbc02d', boxShadow: '0px 0px 10px #fbc02d' };
      default:
        return { borderColor: '#2e7d32', boxShadow: '0px 0px 10px #2e7d32' };
    }
  };

  const getStatusImage = (status) => {
    switch (status) {
      case 'In-zone':
        return inZoneImage;
      case 'Out-of-zone':
        return outOfZoneImage;
      case 'Moved-out':
        return movedOutImage;
      default:
        return defaultImage;
    }
  };

  const cardStyle = getStatusStyle(notification.status);
  const statusImage = getStatusImage(notification.status);
  const lastUpdatedAt = new Date(notification.modified_at).toLocaleString();

  return (
    <MainCard title="Asset Status" style={{ ...cardStyle, borderWidth: '2px', borderStyle: 'solid' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" component="div">
          {notification.status}
        </Typography>
        <Typography variant="body2" component="div">
          Last Updated At: {lastUpdatedAt}
        </Typography>
      </div>
      <CardContent style={{ height: '350px' }}>
        <Grid container direction="column" style={{ height: '100%' }}>
          <Grid container item justifyContent="center" alignItems="center" style={{ flexGrow: 1 }}>
            <Grid item xs={12} style={{ textAlign: 'center', marginTop: '-16px' }}>
              <img src={statusImage} alt={notification.status} style={{ width: '450px', height: '400px' }} />
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </MainCard>
  );
};

export default Status;
