import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  CardContent,
  Grid,
  Typography,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import BatteryFullOutlinedIcon from '@mui/icons-material/BatteryFullOutlined';
import BatteryAlertOutlinedIcon from '@mui/icons-material/BatteryAlertOutlined';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Main Outzonesub Component
const Outzonesub = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // eslint-disable-line no-unused-vars
  const [showMoreDialog, setShowMoreDialog] = useState(false); // State for controlling asset dialog visibility
  const [showBatteryDialog, setShowBatteryDialog] = useState(false); // State for controlling battery dialog visibility

  const navigate = useNavigate();

  const onLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/pages/login/login3'); // Redirect to login page
  };

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('accessToken');

      if (!token) {
        onLogout();
        return;
      }

      try {
        // const response = await axios.get('http://164.52.197.111:8000/users/me/profile', {
        const response = await axios.get('http://localhost:8000/users/me/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(response.data);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          onLogout();
        } else {
          console.error('Error fetching user data:', error);
          setError('Error fetching data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Define how many assets to display initially
  const initialAssetCount = 1;

  // Function to open the asset dialog
  const handleOpenDialog = () => {
    setShowMoreDialog(true);
  };

  // Function to close the asset dialog
  const handleCloseDialog = () => {
    setShowMoreDialog(false);
  };

  // Function to open the battery status dialog
  const handleOpenBatteryDialog = () => {
    setShowBatteryDialog(true);
  };

  // Function to close the battery status dialog
  const handleCloseBatteryDialog = () => {
    setShowBatteryDialog(false);
  };

  if (loading) {
    return (
      <MainCard content={false}>
        <CardContent style={{ height: '600px' }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <div>Loading...</div>
            </Grid>
          </Grid>
        </CardContent>
      </MainCard>
    );
  }

  return (
    <MainCard title="User Profile">
      <CardContent>
        <Grid container spacing={2}>
          {userData ? (
            <>
              <Grid item xs={12} style={{ marginTop: '3px' }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <PersonOutlineIcon style={{ fontSize: '1.2rem' }} /> Name
                  <span style={{ marginLeft: '120px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>
                    {userData.first_name} {userData.last_name}
                  </span>
                </Typography>
              </Grid>

              <Grid item xs={12} style={{ marginTop: '13px' }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <WorkOutlineIcon style={{ fontSize: '1.2rem' }} /> Department
                  <span style={{ marginLeft: '60px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', color: 'GrayText' }}>{userData.dept}</span>
                </Typography>
              </Grid>

              <Grid item xs={12} style={{ marginTop: '13px' }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <PhoneOutlinedIcon style={{ fontSize: '1.2rem' }} /> Phone number
                  <span style={{ marginLeft: '35px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', color: 'GrayText' }}>
                    {userData.mobile_number || 'N/A'}
                  </span>
                </Typography>
              </Grid>

              <Grid item xs={12} style={{ marginTop: '13px' }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <EmailOutlinedIcon style={{ fontSize: '1.2rem' }} /> Email
                  <span style={{ marginLeft: '125px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', color: 'GrayText' }}>{userData.email}</span>
                </Typography>
              </Grid>

              <Grid item xs={12} style={{ marginTop: '13px', }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <LocalOfferOutlinedIcon style={{ fontSize: '1.2rem' }} />
                  <span style={{ marginRight: '1px' }}>Assets</span>
                  <span style={{ marginLeft: '120px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', color: 'GrayText' }}>
                    {userData.assets.slice(0, initialAssetCount).map((asset, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && ', '}
                        {asset.asset_name}  ({asset.real_tag_id})
                      </React.Fragment>
                    ))}
                    {userData.assets.length > initialAssetCount && (
                      <Link
                        component="button"
                        variant="body2"
                        onClick={handleOpenDialog}
                        style={{ marginLeft: '10px', color: 'blue', textDecoration: 'underline' }}
                      >
                        + Show more
                      </Link>
                    )}
                  </span>
                </Typography>
              </Grid>

              {/* Battery Status Section with Show More */}
              <Grid item xs={12} style={{ marginTop: '7px' }}>
                <Typography variant="body1" style={{ fontSize: '1.2rem' }}>
                  <BatteryFullOutlinedIcon style={{ fontSize: '1.2rem' }} />
                  Battery Status
                  <span style={{ marginLeft: '50px', color: 'GrayText', marginTop: '90px' }}>
                    :
                  </span>
                  <span style={{ marginLeft: '10px', marginTop: '90px', color: 'GrayText' }}>
                    {userData.assets
                      .slice(0, initialAssetCount)
                      .map((asset, index) => (
                        <React.Fragment key={index}>
                          {index > 0 && ', '}
                          {asset.battery_status === 'Normal' ? (
                            <BatteryFullOutlinedIcon style={{ fontSize: '1.8rem', color: 'green' }} />
                          ) : asset.battery_status === 'Low' ? (
                            <BatteryAlertOutlinedIcon style={{ fontSize: '1.8rem', color: 'red' }} />
                          ) : (
                            <span>{asset.battery_status}</span>
                          )}
                        </React.Fragment>
                      ))}
                    {userData.assets.length > initialAssetCount && (
                      <Link
                        component="button"
                        variant="body2"
                        onClick={handleOpenBatteryDialog}
                        style={{ marginLeft: '10px', color: 'blue', textDecoration: 'underline' }}
                      >
                        + Show more
                      </Link>
                    )}
                  </span>
                </Typography>
              </Grid>

            </>
          ) : (
            <Grid item xs={12}>
              <Typography variant="body1" style={{ fontSize: '1.2rem', color: 'GrayText' }}>
                No user data found.
              </Typography>
            </Grid>
          )}
        </Grid>

        {/* Dialog for Show More Assets */}
        <Dialog open={showMoreDialog} onClose={handleCloseDialog}>
          <DialogTitle>More Assets</DialogTitle>
          <DialogContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Asset Name</TableCell>
                    <TableCell>Serial Number</TableCell>
                    <TableCell>Real Tag ID</TableCell>
                    
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userData.assets.map((asset, index) => (
                    <TableRow key={index}>
                      <TableCell>{asset.asset_name}</TableCell>
                      <TableCell>{asset.serial_number}</TableCell>
                      <TableCell>{asset.real_tag_id}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* Dialog for Show More Battery Status */}
        <Dialog open={showBatteryDialog} onClose={handleCloseBatteryDialog}>
          <DialogTitle>More Battery Status</DialogTitle>
          <DialogContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Tag ID</TableCell>
                    <TableCell align="center">Battery Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userData.assets.map((asset, index) => (
                    <TableRow key={index}>
                      <TableCell>{asset.real_tag_id}</TableCell>
                      <TableCell>
                        {asset.battery_status === 'Normal' ? (
                          <BatteryFullOutlinedIcon
                            style={{ width: '3.5rem', height: '1.8rem', color: 'green' }}
                          />
                        ) : asset.battery_status === 'Low' ? (
                          <BatteryAlertOutlinedIcon
                            style={{ width: '3.5rem', height: '1.8rem', color: 'red' }}
                          />
                        ) : (
                          <span>{asset.battery_status}</span>
                        )}
                      </TableCell>

                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseBatteryDialog} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>

      </CardContent>
    </MainCard>
  );
};

// PropTypes for validation
Outzonesub.propTypes = {
  assets: PropTypes.arrayOf(
    PropTypes.shape({
      asset_name: PropTypes.string.isRequired,
      real_tag_id: PropTypes.string.isRequired,
      battery_status: PropTypes.string.isRequired,
    })
  ),
};

export default Outzonesub;
