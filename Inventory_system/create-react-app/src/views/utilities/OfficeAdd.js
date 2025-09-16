import React, { useState, useEffect } from 'react';
import {
    TextField, Button, Grid, Snackbar, InputLabel, MenuItem,
    FormControl, Select, Alert
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { useNavigate } from 'react-router-dom';
import './../utilities/Typography.css'
import api from './../../api.js'


const OfficeAdd = () => {
    const [formData, setFormData] = useState({
        Asset_id: '',
        location: '',
        remarks: '',
        status: '',
        created_by: '',
        last_Checkhed: '',
        asset_status: '',
    });

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const navigate = useNavigate();
    const [selectedAsset, setSelectedAsset] = useState([]);
    const today = new Date();


    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        try {
            const response = await api.get('/assets/active');
            setSelectedAsset(response.data); // Ensure this is an array of asset objects
        } catch (error) {
            console.error('Error fetching assets:', error);
        }
    };


    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const token = localStorage.getItem('accessToken'); // Retrieve the token from localStorage

            if (!token) {
                throw new Error('No authentication token found. Please log in again.');
            }

            await axios.post('http://164.52.197.111:8000/office/', {
                Asset_id: formData.Asset_id,
                location: formData.location,
                remarks: formData.remarks,
                status: formData.status,
                created_by: formData.created_by,
                last_Checkhed: formData.last_Checkhed,
                asset_status: formData.asset_status,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`, // Include the token in the Authorization header
                }
            });

            setSnackbarMessage('Office Asset added successfully!');
            setSnackbarSeverity('success');
            setSnackbarOpen(true);
            navigate('/utils/util-office-table');
        } catch (error) {
            console.error('Error adding Office Asset:', error);

            if (error.response && error.response.status === 401) {
                console.error('Unauthorized. Redirecting to login...');
                navigate('/pages/login/login3'); // Redirect to login if unauthorized
            } else {
                setSnackbarMessage('Error adding Office Asset. Please try again.');
                setSnackbarSeverity('error');
                setSnackbarOpen(true);
            }
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    const handleAssetChange = (event) => {
        const selectedAssetId = event.target.value; // Get the selected asset ID
        console.log('Selected Asset ID:', selectedAssetId);

        const selectedAssetObj = selectedAsset.find(asset => asset.id === parseInt(selectedAssetId, 10)); // Find the asset
        console.log('Selected Asset:', selectedAssetObj);

        setFormData({
            ...formData,
            Asset_id: selectedAssetId, // Set the Asset_id in the form data
            // Optionally set other fields if needed
        });
    };


    return (
        <MainCard title="Add New Office Asset">
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2} sx={{ padding: 2 }}>
                    <Grid item xs={12} sm={6}>
                        <label htmlFor="asset_name" style={{ fontWeight: "bold" }}>
                            Asset Name<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                value={formData.Asset_id || ''} // Ensure it is a string or empty string
                                onChange={handleAssetChange}
                                inputProps={{
                                    name: 'asset_name',
                                    id: 'asset_name',
                                }}
                            >
                                <MenuItem value="" disabled>
                                    <em>Select Asset Name</em>
                                </MenuItem>
                                {selectedAsset.map((asset) => (
                                    <MenuItem key={asset.id} value={asset.id}>
                                        {`${asset.asset_name} - ${asset.serial_number}`}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="location"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Location<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Location</em>
                                </MenuItem>
                                <MenuItem value="4PAX">4 PAX</MenuItem>
                                <MenuItem value="board_room">Board Room</MenuItem>
                                <MenuItem value="Collab">Collab Area</MenuItem>
                                <MenuItem value="Finance_Accounts">Finance & Accounts</MenuItem>
                                <MenuItem value="godown">Godown</MenuItem>
                                <MenuItem value="lab">Lab</MenuItem>
                                <MenuItem value="md_cabin">MD Cabin</MenuItem>
                                <MenuItem value="Out_door">Out Door</MenuItem>
                                <MenuItem value="Pantry">Pantry</MenuItem>
                                <MenuItem value="reception_area">Reception Area</MenuItem>
                                <MenuItem value="Work_station">Work Station</MenuItem>

                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="asset_status"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Usage Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="asset_status"
                                value={formData.asset_status}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Status</em>
                                </MenuItem>
                                <MenuItem value="Idle">Idle</MenuItem>
                                <MenuItem value="In Use">In Use</MenuItem>
                                <MenuItem value="Lost">Lost Asset</MenuItem>
                                {/* <MenuItem value="Moved_to_inventory">Moved To Inventory</MenuItem> */}

                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="created_by"
                            style={{ fontWeight: "bold" }}>
                            Created By<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="created_by"
                            value={formData.created_by}
                            onChange={(e) => {
                                let input = e.target.value;
                                if (!/^[a-zA-Z]/.test(input)) {
                                    input = input.substring(1);
                                }
                                input = input.replace(/[^a-zA-Z\s]/g, '');
                                input = input.slice(0, 25);
                                setFormData({ ...formData, created_by: input });
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="status"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Condition Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Status</em>
                                </MenuItem>
                                <MenuItem value="Operational">Operational</MenuItem>
                                <MenuItem value="Non-Operational">Non-Operational</MenuItem>
                                <MenuItem value="Damaged">Damaged</MenuItem>
                                {/* <MenuItem value="Moved_to_inventory">Moved To Inventory</MenuItem> */}

                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="last_Checkhed" style={{ fontWeight: "bold" }}>
                            Last Checked On<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            type="date"
                            variant="outlined"
                            fullWidth
                            name="last_Checkhed"
                            value={formData.last_Checkhed}
                            onChange={handleChange}
                            InputProps={{
                                inputProps: {
                                    // min: today.toISOString().split('T')[0],
                                    max: today.toISOString().split('T')[0],
                                },
                                onFocus: (event) => event.target.showPicker(),
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="remarks" style={{ fontWeight: "bold" }}>
                            Remarks
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="remarks"
                            value={formData.remarks}
                            onChange={handleChange}
                            inputProps={{ maxLength: 250 }} // Limit input to 250 characters
                        />
                    </Grid>

                    {/* <Grid item xs={6}>
                        <label htmlFor="is_active">
                            Activate Asset
                        </label>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                />
                            }
                        />
                    </Grid> */}

                    <Grid container justifyContent="flex-end" item xs={12}>
                        <Button className="submit" type="submit" variant="contained" color="primary">
                            Submit
                        </Button>
                    </Grid>



                </Grid>
            </form>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // Position Snackbar at top-right
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbarSeverity} // Adjust based on your need, e.g., 'success'
                    sx={{
                        width: '100%',
                        backgroundColor: 'green', // Green background color
                        color: 'white', // White text color
                        '& .MuiAlert-icon': {
                            color: 'white', // Icon color
                        },
                        '& .MuiAlert-message': {
                            color: 'white', // Message color
                        },
                    }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>

        </MainCard>
    );
};

export default OfficeAdd;
