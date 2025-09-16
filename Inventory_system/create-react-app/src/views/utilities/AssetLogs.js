import React, { useState, useEffect } from 'react';
import {
    Table, TableContainer, TableHead, TableBody, TableRow, TableCell, TablePagination, TextField, Button, Box,
    Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText,
    FormControlLabel, Checkbox, Paper, Select, MenuItem

} from '@mui/material';

import { IconButton } from '@mui/material';

import MainCard from 'ui-component/cards/MainCard';
import api from '../../api.js';
import './../utilities/Typography.css';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
import './../utilities/Typography.css';
import CloseIcon from '@mui/icons-material/Close';
import { format } from 'date-fns';

const AssetLogs = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchText, setSearchText] = useState('');
    const [asset, setAsset] = useState([]);
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
    const [deletingAssetId, setDeletingAssetId] = useState(null);
    const [isNeglected, setIsNeglected] = useState(false);

    const [selectedLog, setSelectedLog] = React.useState('');
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [selectedassetDetails, setSelectedassetDetails] = useState(null);
    const [errorDialogOpen, setErrorDialogOpen] = useState(false);
    const [errorDialogContent, setErrorDialogContent] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchasset();
    }, []);

    const fetchasset = async () => {
        try {
            const token = localStorage.getItem('accessToken'); // Retrieve the token from localStorage

            if (!token) {
                throw new Error('No authentication token found. Please log in again.');
            }

            const response = await api.get('/assets/logs/assets', {
                headers: {
                    Authorization: `Bearer ${token}`, // Include the token in the Authorization header
                }
            });

            setAsset(response.data); // Update the state with the fetched data
        } catch (error) {
            console.error('Error fetching asset:', error);

            if (error.response && error.response.status === 401) {
                console.error('Unauthorized. Redirecting to login...');
                navigate('/pages/login/login3'); // Redirect to login if unauthorized
            } else {
                // Optionally handle other errors or display an error message
            }
        }
    };


    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // const handleDeleteConfirmationOpen = (id) => {
    //     setDeletingAssetId(id);
    //     setDeleteConfirmationOpen(true);
    // };

    const handleDeleteConfirmationClose = () => {
        setDeleteConfirmationOpen(false);
        setDeletingAssetId(null);
    };

    const handleDeleteAsset = async (id, isNeglected) => {
        try {
            // Include `is_neglated` and `sliderValue` in the request body or handle them as needed
            await api.delete(`/assets/${id}`, {
                data: { is_neglated: isNeglected }
            });

            setAsset(asset.filter((s) => s.id !== id));
            handleDeleteConfirmationClose(); // Close the confirmation dialog after deletion
        } catch (error) {
            console.error('Error deleting asset:', error);
            if (error.response && error.response.status === 400) {
                setErrorDialogContent('The asset is mapped with other entities. Please delete the associated models first.');
                setErrorDialogOpen(true);
            } else {
                setErrorDialogContent('Error deleting asset. Please try again.');
                setErrorDialogOpen(true);
            }
        }
    };


    const handleViewDetails = (asset) => {
        setSelectedassetDetails(asset);
        setViewDialogOpen(true);
    };

    const filteredasset = asset.filter((asset) =>
        (asset.asset_name || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.make || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.total_cost || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.vendor || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.inward_date || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.warranty_date || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.serial_number || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.asset_status || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (asset.is_neglated !== undefined ? asset.is_neglated.toString().toLowerCase() : '').includes(searchText.toLowerCase()) ||
        (asset.is_active !== undefined ? asset.is_active.toString().toLowerCase() : '').includes(searchText.toLowerCase())
    );

    // Function to format the date
    const formatDate = (dateString) => {
        if (!dateString) return 'Empty';
        return format(new Date(dateString), "dd-MM-yyyy hh:mm a");
    };



    const highlightSearchText = (text) => {
        if (!searchText || typeof text !== 'string') {
            return text;
        }

        const regex = new RegExp(`(${searchText})`, 'gi');
        const parts = text.split(regex);

        return parts.map((part, index) => {
            return regex.test(part) ? (
                <span
                    key={index}
                    style={{
                        backgroundColor: 'rgb(252, 252, 114)',
                        fontWeight: 'bold',
                        borderRadius: '6px',
                        padding: '4px'
                    }}
                >
                    {part}
                </span>
            ) : (
                part
            );
        });
    };

    const handleLogChange = (event) => {
        const log = event.target.value;
        setSelectedLog(log);

        if (log === 'log1') {
            navigate('/utils/util-asset-registration');
        }

        // else if (log === 'log2') 
        //     {
        //     navigate('/utils/util-asset-import');
        // } 
        else if (log === 'log3') {
            navigate('/utils/util-delete-table');
        }
    };


    const handleErrorDialogClose = () => {
        setErrorDialogOpen(false);
    };

    return (
        <MainCard title="Asset Logs">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ width: '250px' }}>
                    <TextField
                        label="Search"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        inputProps={{ maxLength: 25 }}
                    />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Select
                        value={selectedLog}
                        onChange={handleLogChange}
                        displayEmpty
                        sx={{ mr: 2, width: 170 }}
                    >
                        <MenuItem value="" disabled>
                            Select Log
                        </MenuItem>
                        <MenuItem value="log1">Asset Details</MenuItem>
                        {/* <MenuItem value="log2">Import Assets</MenuItem> */}
                        <MenuItem value="log3">Deleted Assets</MenuItem>
                    </Select>

                </Box>

            </Box>

            <TableContainer>
                <Table>
                    <TableHead style={{ backgroundColor: '#f4effe' }}>
                        <TableRow>

                            <TableCell align="center">Asset Name</TableCell>
                            <TableCell align="center">Make</TableCell>
                            <TableCell align="center">Serial Number</TableCell>
                            <TableCell align="center">Vendor</TableCell>
                            <TableCell align="center">Inward Date</TableCell>
                            <TableCell align="center">Asset Status</TableCell>
                            <TableCell align="center">Time Stamp</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredasset.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((asset) => (
                            <TableRow key={asset.id}>
                                <TableCell align="center" style={{ color: highlightSearchText(asset.asset_name) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.asset_name) || 'Empty'}
                                </TableCell>


                                <TableCell align="center" style={{ color: highlightSearchText(asset.make) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.make) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(asset.serial_number) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.serial_number) || 'Empty'}
                                </TableCell>
                                <TableCell align="center" style={{ color: highlightSearchText(asset.vendor) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.vendor) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(asset.inward_date) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.inward_date) || 'Empty'}
                                </TableCell>
                                <TableCell align="center" style={{ color: highlightSearchText(asset.asset_status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(asset.asset_status) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(asset.created_at) ? 'inherit' : 'lightgray' }}>
                                    {asset.created_at
                                        ? format(new Date(asset.created_at), "dd-MM-yyyy hh:mm a")
                                        : 'Empty'
                                    }
                                </TableCell>

                                <TableCell align="center">

                                    <IconButton onClick={() => handleViewDetails(asset)}>
                                        <VisibilityIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <TablePagination
                    component="div"
                    count={filteredasset.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 15]}
                />
            </TableContainer>

            <Dialog
                open={viewDialogOpen}
                onClose={() => setViewDialogOpen(false)}
                maxWidth="lg"
                sx={{ '& .MuiDialog-paper': { width: '25%', height: '60%' } }}
            >
                <DialogTitle sx={{ fontSize: '30px', textAlign: 'center' }}>Asset Details</DialogTitle>
                <DialogContent>
                    {selectedassetDetails && (
                        <TableContainer component={Paper}>
                            <Table>
                                {/* <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold', color: 'gray' }}>Field</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: 'gray' }}>Value</TableCell>
                  </TableRow>
                </TableHead> */}
                                <TableBody>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Asset Name</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.asset_name}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Make</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.make}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Model</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.model}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Serial Number</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.serial_number}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Asset Type</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.asset_type}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Asset Status</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.asset_status}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Quantities</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.quantities}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Unit Cost</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.unit_cost}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Total Cost</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.total_cost}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Vendor</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.vendor}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Inward Date</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.inward_date}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Lost Date</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.lost_date}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Warranty Date</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedassetDetails.warranty_date}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Created At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedassetDetails.created_at)}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Last Updated At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedassetDetails.modified_at)}</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </DialogContent>
            </Dialog>

            {/* // Add the delete confirmation dialog component */}
            <Dialog className="deletepopup" open={deleteConfirmationOpen}
                onClose={(_, reason) => {
                    if (reason !== 'backdropClick') {
                        handleDeleteConfirmationClose();
                    }
                }}
            >
                <DialogTitle style={{ textAlign: 'center' }}>
                </DialogTitle>
                <DialogContent>
                    <Box display="flex" flexDirection="column" alignItems="center">
                        <div style={{
                            backgroundColor: 'white', width: '70px', height: '70px', borderRadius: '50%',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '16px',
                            border: '5px solid red',
                        }}>
                            <CloseIcon style={{ color: 'red', fontSize: '45px', fontWeight: 'bold' }} />
                        </div>

                        <DialogContentText style={{ fontSize: '30px', color: 'black', fontWeight: 'bold' }}>
                            Delete?
                        </DialogContentText>
                        <DialogContentText style={{ marginTop: '20px', fontSize: '20px' }}>
                            Are you sure you want to delete this asset?
                        </DialogContentText>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={isNeglected}
                                    onChange={(e) => setIsNeglected(e.target.checked)}
                                    name="is_neglated"
                                    color="primary"
                                />
                            }
                            label="Neglected"
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button className="cancel1" onClick={handleDeleteConfirmationClose} color="primary">
                        Cancel
                    </Button>
                    <Button className="delete" onClick={() => handleDeleteAsset(deletingAssetId, isNeglected)}
                        color="error"
                        autoFocus
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog open={errorDialogOpen} onClose={handleErrorDialogClose}>
                <DialogTitle>Error</DialogTitle>
                <DialogContent>
                    <DialogContentText>{errorDialogContent}</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleErrorDialogClose} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </MainCard>
    );
};

export default AssetLogs;
