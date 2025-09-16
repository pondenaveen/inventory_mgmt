import { useEffect, useState } from 'react';
import {
  Grid,
  // FormControl, InputLabel, Select, MenuItem
} from '@mui/material';

// import NotificationCount from './NotificationCount';

import { gridSpacing } from 'store/constant';

import './Dashboard.css';
import './../../utilities/Typography.css';


const Dashboard = () => {
  const [isLoading, setLoading] = useState(true);  // eslint-disable-line no-unused-vars



  useEffect(() => {
    setLoading(false);
  }, []);

  const [accessToken, setAccessToken] = useState('');

  useEffect(() => {
    const storedAccessToken = localStorage.getItem('accessToken');
    setAccessToken(storedAccessToken);
  }, []);

  useEffect(() => {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('accessToken', accessToken);
    window.history.replaceState({}, '', currentUrl.toString());
  }, [accessToken]);



  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>


        </Grid>
      </Grid>



      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>


          {/* <Grid item lg={3} md={6} sm={6} xs={12}>
            <NotificationCount isLoading={isLoading} />
          </Grid> */}
        </Grid>
      </Grid>



    </Grid>
  );
};

export default Dashboard;