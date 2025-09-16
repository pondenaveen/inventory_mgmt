import React, { useEffect, useState } from 'react';
import { Grid, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import axios from 'axios';

import { gridSpacing } from 'store/constant';
import Outzonesub from './Outzonesub';
import './Dashboard.css';
import './../../utilities/Typography.css';
import Usertrack from './Usertrack';
import Status from './Status';
import BarGraph from './Bar';


const Dashboard = () => {
  const [isLoading, setLoading] = useState(true);
  const [accessToken, setAccessToken] = useState('');
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    const storedAccessToken = localStorage.getItem('accessToken');
    setAccessToken(storedAccessToken);
  }, []);

  useEffect(() => {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('accessToken', accessToken);
    window.history.replaceState({}, '', currentUrl.toString());
  }, [accessToken]);

  useEffect(() => {
    const fetchTags = async () => {
      if (accessToken) {
        try {
          const response = await axios.get('http://localhost:8000/users/me/profile', {
            headers: { Authorization: `Bearer ${accessToken}` },
          });

          if (response.data && response.data.assets) {
            const fetchedTags = response.data.assets.map((asset) => ({
              real_tag_id: asset.real_tag_id,
              asset_name: asset.asset_name,
            }));
            setTags(fetchedTags);
            if (fetchedTags.length > 0) {
              setSelectedTag(fetchedTags[0].real_tag_id); // Set the first tag as default
            }
          }
        } catch (error) {
          console.error('Error fetching tags:', error);
        }
      }
    };

    fetchTags();
  }, [accessToken]);

  const handleTagSelect = (event) => {
    setSelectedTag(event.target.value);
  };

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12} md={6} style={{ marginBottom: '-25px' }}>
            <Outzonesub isLoading={isLoading} />
          </Grid>

          <Grid item xs={12} md={6} style={{ marginBottom: '-25px' }}>
            <Usertrack isLoading={isLoading} />
          </Grid>

          <Grid item xs={12} lg={6} />
          <Grid item xs={3} />
          <Grid item xs={12} lg={3} md={6} sm={6}>
            <FormControl fullWidth variant="outlined" style={{ margin: '16px 0' }}>
              <InputLabel id="select-tag-label">Select a Tag</InputLabel>
              <Select
                labelId="select-tag-label"
                value={selectedTag}
                onChange={handleTagSelect}
                label="Select a Tag"
              >
                <MenuItem value="" disabled hidden>
                  Select Tag
                </MenuItem>
                {tags.map((tag) => (
                  <MenuItem key={tag.real_tag_id} value={tag.real_tag_id}>
                    {tag.real_tag_id}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6} style={{ marginTop: '-25px' }}>
            <BarGraph selectedTag={selectedTag} isLoading={isLoading} />
          </Grid>

          <Grid item xs={12} md={6} style={{ marginTop: '-25px' }}>
            <Status isLoading={isLoading} selectedTag={selectedTag} onLogout={() => console.log('Logout')} />
          </Grid>

        </Grid>
      </Grid>
    </Grid>
  );
};

export default Dashboard;
