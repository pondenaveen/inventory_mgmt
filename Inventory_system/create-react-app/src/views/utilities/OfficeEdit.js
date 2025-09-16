import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainCard from 'ui-component/cards/MainCard';
import {
    TextField, Button, Grid, Snackbar, Alert, FormControl, Select, MenuItem, InputLabel

} from '@mui/material';
import axios from 'axios';
import './../utilities/Typography.css';

const OfficeEdit = () => {
    const { officeId } = useParams();
    const navigate = useNavigate();
    const today = new Date().toISOString().split('T')[0];
    // State to hold office asset data
    const [selectedOfficeAsset, setSelectedOfficeAsset] = useState({
        Asset_id: '',
        location: '',
        remarks: '',
        status: '',
        created_by: '',
        last_Checked: today,
        asset_status: '',
        updated_by: '',
    });

    const [selectedAsset, setSelectedAsset] = useState([]); // State to hold asset options for the dropdown
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchOfficeAsset();
        fetchAssets(); // Fetch asset options for the dropdown
    }, [officeId]);

    // Fetch the office asset data by ID
    const fetchOfficeAsset = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            const response = await axios.get(`http://164.52.197.111:8000/office/${officeId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setSelectedOfficeAsset({
                Asset_id: response.data.Asset_id,
                location: response.data.location,
                remarks: response.data.remarks,
                status: response.data.status,
                created_by: response.data.created_by,
                last_Checkhed: response.data.last_Checkhed,
                asset_status: response.data.asset_status,
                updated_by: response.data.updated_by,
            });
        } catch (error) {
            console.error('Error fetching office asset data:', error);
            if (error.response && error.response.status === 401) {
                navigate('/pages/login/login3');
            } else {
                setError('Error fetching office asset data. Please try again.');
            }
        }
    };

    // Fetch all assets for the dropdown
    const fetchAssets = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            const response = await axios.get('http://164.52.197.111:8000/assets', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSelectedAsset(response.data);
        } catch (error) {
            console.error('Error fetching assets:', error);
            setError('Error fetching assets. Please try again.');
        }
    };

    // Handle input change for text fields
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSelectedOfficeAsset((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    // Handle asset selection change
    const handleAssetChange = (e) => {
        const { value } = e.target;
        setSelectedOfficeAsset((prevState) => ({
            ...prevState,
            Asset_id: value,
        }));
    };

    // Handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const token = localStorage.getItem('accessToken');
            await axios.put(`http://164.52.197.111:8000/office/${officeId}`, selectedOfficeAsset, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setSuccess(true);
            navigate('/utils/util-office-table');
        } catch (error) {
            console.error('Failed to update office asset:', error);
            setError('Failed to update office asset. Please try again.');
        }
    };

    return (
        <MainCard title="Update Office Asset">
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    {/* Asset Name Dropdown */}
                    <Grid item xs={12} sm={6}>
                        <label htmlFor="asset_name" style={{ fontWeight: "bold" }}>
                            Asset Name<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                value={selectedOfficeAsset.Asset_id || ''}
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
                        <InputLabel htmlFor="location" style={{ fontWeight: "bold", color: "black" }}>
                            Location<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="location"
                                value={selectedOfficeAsset.location || ''}
                                onChange={handleInputChange}
                                displayEmpty
                                disabled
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
                        <InputLabel htmlFor="asset_status" style={{ fontWeight: "bold", color: "black" }}>
                            Usage Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="asset_status"
                                value={selectedOfficeAsset.asset_status || ''}
                                onChange={handleInputChange}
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

                    <Grid item xs={6}>
                        <label htmlFor="created_by" style={{ fontWeight: "bold" }}>
                            Created By<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="created_by"
                            value={selectedOfficeAsset.created_by || ''}
                            onChange={(e) => {
                                let input = e.target.value;
                                if (!/^[a-zA-Z]/.test(input)) {
                                    input = input.substring(1);
                                }
                                input = input.replace(/[^a-zA-Z\s]/g, '');
                                input = input.slice(0, 25);
                                setSelectedOfficeAsset((prevState) => ({
                                    ...prevState,
                                    created_by: input,
                                }));
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={6}>
                        <label htmlFor="updated_by" style={{ fontWeight: "bold" }}>
                            Updated By<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="updated_by"
                            value={selectedOfficeAsset.updated_by || ''}
                            onChange={(e) => {
                                let input = e.target.value;
                                if (!/^[a-zA-Z]/.test(input)) {
                                    input = input.substring(1);
                                }
                                input = input.replace(/[^a-zA-Z\s]/g, '');
                                input = input.slice(0, 25);
                                setSelectedOfficeAsset((prevState) => ({
                                    ...prevState,
                                    updated_by: input,
                                }));
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="status" style={{ fontWeight: "bold", color: "black" }}>
                            Condition Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="status"
                                value={selectedOfficeAsset.status || ''}
                                onChange={handleInputChange}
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
                        <label htmlFor="last_Checked" style={{ fontWeight: "bold" }}>
                            Last Checked On<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            type="date"
                            name="last_Checked"
                            fullWidth
                            value={selectedOfficeAsset.last_Checked}
                            onChange={handleInputChange}
                            InputProps={{
                                inputProps: {
                                    max: today,
                                    // min: today,
                                },
                            }}
                            onFocus={(event) => event.target.showPicker()}
                        // disabled
                        />
                    </Grid>


                    <Grid item xs={6}>
                        <label htmlFor="remarks" style={{ fontWeight: "bold" }}>
                            Remarks
                        </label>
                        <TextField
                            variant="outlined"

                            name="remarks"
                            fullWidth
                            value={selectedOfficeAsset.remarks || ''}
                            onChange={handleInputChange}
                            inputProps={{ maxLength: 250 }}
                        />
                    </Grid>



                    {/* Submit Button */}
                    <Grid container justifyContent="flex-end">
                        <Button className="update" variant="contained" color="primary" type="submit">
                            Update Asset
                        </Button>
                    </Grid>
                </Grid>
            </form>

            {/* Error Snackbar */}
            {error && (
                <Snackbar open autoHideDuration={6000} onClose={() => setError('')}>
                    <Alert onClose={() => setError('')} severity="error" sx={{ width: '100%' }}>
                        {error}
                    </Alert>
                </Snackbar>
            )}

            {/* Success Snackbar */}
            {success && (
                <Snackbar open autoHideDuration={6000} onClose={() => setSuccess(false)}>
                    <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
                        Asset updated successfully!
                    </Alert>
                </Snackbar>
            )}
        </MainCard>
    );
};

export default OfficeEdit;
