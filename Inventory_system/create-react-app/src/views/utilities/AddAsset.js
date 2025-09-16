import React, { useState, useEffect } from 'react';
import {
    TextField, Button, Grid, Snackbar,
    InputLabel, FormControl, Select, MenuItem, Alert
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
// import api from './../../api.js';
import { useNavigate } from 'react-router-dom';
import './../utilities/Typography.css'
import axios from 'axios';


const AddAsset = () => {
    const [formData, setFormData] = useState({
        asset_name: '',
        make: '',
        model: '',
        serial_number: '',
        asset_type: '',
        remarks: '',
        asset_status: 'Free To Assign',
        quantities: '',
        unit_cost: '',
        total_cost: '',
        vendor: '',
        inward_date: '',
        warranty_date: '',
        lost_date: '',
        is_active: false
    });
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const navigate = useNavigate();
    const today = new Date();

    useEffect(() => {
        const { quantities, unit_cost } = formData;
        const calculatedTotalCost = parseFloat(quantities) * parseFloat(unit_cost);
        if (!isNaN(calculatedTotalCost)) {
            setFormData((prevFormData) => ({
                ...prevFormData,
                total_cost: calculatedTotalCost.toFixed(2)
            }));
        }
    }, [formData.quantities, formData.unit_cost]);


    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const token = localStorage.getItem('accessToken'); // Retrieve the token from localStorage

            if (!token) {
                throw new Error('No authentication token found. Please log in again.');
            }

            const assetNameWithSuffix = `4CT_${formData.asset_name}`;

            await axios.post('http://164.52.197.111:8000/assets/', {
                asset_name: assetNameWithSuffix,
                make: formData.make,
                model: formData.model,
                serial_number: formData.serial_number,
                asset_type: formData.asset_type,
                remarks: formData.remarks,
                asset_status: formData.asset_status,
                quantities: formData.quantities,
                unit_cost: formData.unit_cost,
                total_cost: formData.total_cost,
                vendor: formData.vendor,
                inward_date: formData.inward_date,
                warranty_date: formData.warranty_date,
                lost_date: formData.lost_date,
                is_active: formData.is_active,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`, // Include the token in the Authorization header
                }
            });

            setSnackbarMessage('Asset added successfully!');
            setSnackbarSeverity('success');
            setSnackbarOpen(true);
            navigate('/utils/util-asset-registration');
        } catch (error) {
            console.error('Error adding asset:', error);

            if (error.response && error.response.status === 401) {
                console.error('Unauthorized. Redirecting to login...');
                navigate('/pages/login/login3'); // Redirect to login if unauthorized
            } else {
                setSnackbarMessage('Error adding asset. Please try again.');
                setSnackbarSeverity('error');
                setSnackbarOpen(true);
            }
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <MainCard title="Add New Asset">
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2} sx={{ padding: 2 }}>
                    <Grid item xs={12} sm={6}>
                        <label htmlFor="asset_name"
                            style={{ fontWeight: "bold" }}>
                            Asset Name<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="asset_name"
                            value={formData.asset_name}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 50);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, asset_name: input });
                            }}
                            required
                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="make"
                            style={{ fontWeight: "bold" }}>
                            Make<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="make"
                            value={formData.make}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 50);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, make: input });
                            }}
                            required
                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="model"
                            style={{ fontWeight: "bold" }}>
                            Model
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="model"
                            value={formData.model}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 50);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, model: input });
                            }}
                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="serial_number" style={{ fontWeight: "bold" }}>
                            Serial Number<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="serial_number"
                            value={formData.serial_number}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 20); // Limit input to 20 characters
                                input = input.replace(/[^a-zA-Z0-9]/g, ''); // Allow only alphanumeric characters
                                setFormData({ ...formData, serial_number: input });
                            }}
                            required
                        />
                    </Grid>



                    <Grid item xs={12} sm={6}>
                        <label htmlFor="asset_type"
                            style={{ fontWeight: "bold" }}>
                            Asset Type<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="asset_type"
                            value={formData.asset_type}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 20);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, asset_type: input });
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="asset_status"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Asset Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="asset_status"
                                value={formData.asset_status}
                                onChange={handleChange}

                            >
                                <MenuItem value="Free To Assign">Free To Assign</MenuItem>
                                <MenuItem value="In Use">In Use</MenuItem>
                                <MenuItem value="Under Maintainance">Under Maintainance</MenuItem>
                                <MenuItem value="Lost">Lost</MenuItem>
                                <MenuItem value="Disposed">Disposed</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>


                    <Grid item xs={12} sm={4}>
                        <label htmlFor="quantities"
                            style={{ fontWeight: "bold" }}>
                            Quantities<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="quantities"

                            value={formData.quantities}
                            onChange={(e) => {
                                let enteredNumber = e.target.value.replace(/\D/g, '');
                                if (enteredNumber.length > 5) {
                                    enteredNumber = enteredNumber.slice(0, 5);
                                }
                                setFormData(prevState => ({
                                    ...prevState,
                                    quantities: enteredNumber
                                }));
                            }}
                            required
                        />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <label htmlFor="unit_cost" style={{ fontWeight: "bold" }}>
                            Unit Cost in INR<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="unit_cost"
                            value={formData.unit_cost}
                            onChange={(e) => {
                                let enteredValue = e.target.value.replace(/[^\d.]/g, ''); // Allow digits and a period
                                if (enteredValue.split('.').length > 2) { // Prevent more than one period
                                    enteredValue = enteredValue.replace(/\.+$/, ''); // Remove additional periods
                                }
                                if (enteredValue.split('.')[0].length > 5) { // Limit to 5 digits before the period
                                    enteredValue = enteredValue.slice(0, 5) + (enteredValue.includes('.') ? '.' + enteredValue.split('.')[1] : '');
                                }
                                setFormData(prevState => ({
                                    ...prevState,
                                    unit_cost: enteredValue
                                }));
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <label htmlFor="total_cost"
                            style={{ fontWeight: "bold" }}>
                            Total Cost in INR<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="total_cost"
                            value={formData.total_cost}
                            InputProps={{ readOnly: true }}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="vendor"
                            style={{ fontWeight: "bold" }}>
                            Vendor Name
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="vendor"
                            value={formData.vendor}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 50);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, vendor: input });
                            }}

                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="inward_date" style={{ fontWeight: "bold" }}>
                            Inward Date<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            type="date"
                            variant="outlined"
                            fullWidth
                            name="inward_date"
                            value={formData.inward_date}
                            onChange={handleChange}
                            InputProps={{
                                inputProps: {
                                    max: today.toISOString().split('T')[0], // Restrict future dates
                                },
                                onFocus: (event) => event.target.showPicker(), // Show calendar on focus
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="warranty_date" style={{ fontWeight: "bold" }}>
                            Warranty Date
                        </label>
                        <TextField
                            type="date"
                            variant="outlined"
                            fullWidth
                            name="warranty_date"
                            value={formData.warranty_date}
                            onChange={handleChange}
                            InputProps={{
                                // Optionally set max date or other validation here
                                onFocus: (event) => event.target.showPicker(), // Show calendar on focus
                            }}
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

export default AddAsset;
