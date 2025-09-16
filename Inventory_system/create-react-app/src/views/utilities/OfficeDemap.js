import React, { useState, useEffect } from 'react';
import MainCard from 'ui-component/cards/MainCard';
import {
    TextField, Button, Box, Grid, Select, MenuItem, Checkbox, FormControlLabel,
    FormControl,
} from '@mui/material';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';




const OfficeDemap = () => {
    // Get officeId from URL params dynamically
    const { officeId } = useParams();
    const [currentOfficeId, setCurrentOfficeId] = useState(officeId);
    
    // State to manage form inputs
    const [updatedBy, setUpdatedBy] = useState('');
    const [assetStatus, setAssetStatus] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    // Fetch office details if needed
    useEffect(() => {
        if (officeId) {
            setCurrentOfficeId(officeId);
        }
    }, [officeId]);

    // Handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                throw new Error('Authentication token is missing.');
            }

            // Construct the payload
            const payload = {
                updated_by: updatedBy,
                asset_status: assetStatus,
                is_active: isActive
            };

            // Send the PUT request
            const response = await axios.put(`http://164.52.197.111:8000/office/is_demap/${currentOfficeId}`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log("id:", currentOfficeId);
            console.log('Update successful:', response.data);
            setSuccess(true);
            navigate('/utils/util-office-table');
        } catch (error) {
            console.error('Failed to update office asset:', error);
            setError('Failed to update office asset. Please try again.');
        }
    };

    return (
        <MainCard title="Office Asset Detach" sx={{ maxWidth: 1000, mx: 'auto', marginTop: 25, height: 250 }}>
            <Box p={2}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <label htmlFor="updatedBy" style={{ fontWeight: "bold" }}>
                                Updated By<span className="text-danger" style={{ color: 'red' }}> *</span>
                            </label>
                            <TextField
                                id="updatedBy"
                                value={updatedBy}
                                onChange={(e) => setUpdatedBy(e.target.value)}
                                fullWidth
                                margin="normal"
                                required
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <label htmlFor="assetStatus" style={{ fontWeight: "bold" }}>
                                Asset Status<span className="text-danger" style={{ color: 'red' }}> *</span>
                            </label>
                            <FormControl style={{ marginTop: "15px" }} fullWidth>
                                <Select
                                    id="assetStatus"
                                    value={assetStatus}
                                    onChange={(e) => setAssetStatus(e.target.value)}
                                    fullWidth
                                >
                                    <MenuItem value="" disabled>
                                        <em>Select Status</em>
                                    </MenuItem>
                                    <MenuItem value="moved_to_inventory">Moved To Inventory</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                    <Box mt={2}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={!isActive} // Inverted logic here
                                    onChange={(e) => setIsActive(!e.target.checked)} // Invert logic on change
                                    color="primary"
                                />
                            }
                            label="Are You Sure You Want To Replace This Asset?"
                            margin="normal"
                        />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginTop: -4 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit" // Ensure button submits the form
                        >
                            Detach
                        </Button>
                    </Box>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    {success && <p style={{ color: 'green' }}>Update successful!</p>}
                </form>
            </Box>
        </MainCard>
    );
};

export default OfficeDemap;
