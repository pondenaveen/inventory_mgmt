import React, { useState, useEffect } from 'react';
import {
    Table, TableContainer, TableHead, TableBody, TableRow, TableCell, TablePagination, TextField, Button, Box,
    Dialog, DialogTitle, DialogContent, DialogActions, Grid, DialogContentText, FormControlLabel, Checkbox,
    Select, MenuItem, FormControl, Menu, Paper, Snackbar, Alert

} from '@mui/material';

import { IconButton } from '@mui/material';

import MainCard from 'ui-component/cards/MainCard';
import api from '../../api.js';
import './../utilities/Typography.css';
import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
// import DeleteIcon from '@mui/icons-material/Delete';
import './../utilities/Typography.css'
import axios from 'axios';
import { format } from 'date-fns';
import CloseIcon from '@mui/icons-material/Close';

const OfficeTable = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchText, setSearchText] = useState('');
    const [office, setOffice] = useState([]);
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
    const [deletingOfficeId, setDeletingOfficeId] = useState(null);
    const [role, setRole] = useState(null); // Add state for role
    const [isNeglected, setIsNeglected] = useState(false);
    // const [selectedofficeId, setselectedofficeid] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [selectedOfficeDetails, setselectedOfficeDetails] = useState(null);
    const [errorDialogOpen, setErrorDialogOpen] = useState(false);
    const [errorDialogContent, setErrorDialogContent] = useState('');
    const navigate = useNavigate();
    const [selectedLog, setSelectedLog] = React.useState('');
    // const [assets, setAssets] = useState([]);  // eslint-disable-line no-unused-vars
    const [slectedAsset, setSelectedAsset] = useState([]);  // eslint-disable-line no-unused-vars
    const [updatedBy, setUpdatedBy] = useState('');
    const [assetStatus, setAssetStatus] = useState('');

    const [anchorEl, setAnchorEl] = useState(null);
    const [currentOfficeId, setCurrentOfficeId] = useState(null);
    const openMenu = Boolean(anchorEl);

    const [detachDialogOpen1, setDetachDialogOpen1] = useState(false);
    const [assetStatus1, setAssetStatus1] = useState('');
    const [updatedBy1, setUpdatedBy1] = useState('');
    const [isActive1, setIsActive1] = useState(true);
    const [detachOfficeId1, setDetachOfficeId1] = useState(null);  // eslint-disable-line no-unused-vars
    const [errorDialogOpen1, setErrorDialogOpen1] = useState(false);  // eslint-disable-line no-unused-vars
    const [errorDialogContent1, setErrorDialogContent1] = useState('');  // eslint-disable-line no-unused-vars

    const [snackbarOpendelete, setSnackbarOpendelete] = useState(false);
    const [snackbarMessagedelete, setSnackbarMessagedelete] = useState('');
    const [snackbarSeveritydelete, setSnackbarSeveritydelete] = useState('success');
    const handleSnackbarCloseDelete = () => setSnackbarOpendelete(false);

    const [snackbarOpenDetach, setSnackbarOpenDetach] = useState(false);
    const [snackbarSeverityDetach, setSnackbarSeverityDetach] = useState('success'); // 'success' or 'error'
    const [snackbarMessageDetach, setSnackbarMessageDetach] = useState('');
    const handleCloseSnackbarDetach = () => setSnackbarOpenDetach(false);


    useEffect(() => {
        fetchOfficeRole();
    }, []);
    const fetchOfficeRole = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            const response = await axios.get('http://164.52.197.111:8000/users/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRole(response.data.role);
        } catch (error) {
            console.error('Error fetching office role:', error);
            if (error.response && error.response.status === 401) {
                // Handle unauthorized error (e.g., redirect to login)
                console.error('Unauthorized. Redirecting to login...');
                // Optionally redirect to login
                navigate('/pages/login/login3');
            } else {
                setErrorDialogContent('Error fetching office role. Please try again.');
                setErrorDialogOpen(true);
            }
        }
    };

    useEffect(() => {
        fetchOffice();
    }, []);

    const fetchOffice = async () => {
        try {
            const response = await api.get('/office/active');
            setOffice(response.data);
        } catch (error) {
            ``
            console.error('Error fetching office:', error);
        }
    };

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        try {
            const response = await api.get('/assets/');
            setSelectedAsset(response.data);
        } catch (error) {
            console.error('Error fetching assetss:', error);
        }
    };

    const getAssetname = (assetsId) => {
        const assets = slectedAsset.find(assets => assets.id === assetsId);
        return assets ? assets.asset_name : ''; // Return the assets name if found, otherwise return an empty string
    };

    // const getSerialNumber = (assetsId) => {
    //     const assets = slectedAsset.find(assets => assets.id === assetsId);
    //     if (assets) {
    //         console.log('Serial Number:', assets.serial_number);
    //         return assets.serial_number;
    //     } else {
    //         console.log('Asset not found for ID:', assetsId);
    //         return ''; // Return an empty string if the asset is not found
    //     }
    // };



    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleDeleteConfirmationOpen = (id) => {
        setDeletingOfficeId(id);
        setDeleteConfirmationOpen(true);
    };

    const handleDeleteConfirmationClose = () => {
        setDeleteConfirmationOpen(false);
        setDeletingOfficeId(null);
    };

    const handleDeleteoffice = async (id, isNeglected, updatedBy, assetStatus) => {
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                throw new Error('Authentication token is missing.');
            }

            await axios.put(
                `http://164.52.197.111:8000/office/is_neglated/${id}`,
                {
                    is_neglated: isNeglected,
                    updated_by: updatedBy,
                    asset_status: assetStatus,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            // Success handling
            setOffice(office.filter((s) => s.id !== id));
            handleDeleteConfirmationClose();
            setSnackbarMessagedelete('Office asset deleted successfully.');
            setSnackbarSeveritydelete('success');
            setSnackbarOpendelete(true);

        } catch (error) {
            // Error handling
            console.error('Error updating office:', error);

            if (error.response && error.response.status === 400) {
                setErrorDialogContent('The office is associated with other entities. Please remove those associations first.');
                setErrorDialogOpen(true);
            } else {
                setErrorDialogContent('Error updating office. Please try again.');
                setErrorDialogOpen(true);
            }

            setSnackbarMessagedelete('Error updating office. Please try again.');
            setSnackbarSeveritydelete('error');
            setSnackbarOpendelete(true);
        }
    };

    const handleDetach = async (id) => {
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                throw new Error('Authentication token is missing.');
            }

            // Perform the detach request
            await axios.put(
                `http://164.52.197.111:8000/office/is_demap/${id}`, // Adjust the URL path as needed
                {
                    asset_status: assetStatus1,
                    updated_by: updatedBy1,
                    is_active: isActive1
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // If the request is successful, update the office list and close the dialog
            setOffice(prevOffice => prevOffice.filter((s) => s.id !== id));
            setDetachDialogOpen1(false);

            // Trigger the success Snackbar
            setSnackbarSeverityDetach('success');
            setSnackbarMessageDetach('Asset detached successfully');
            setSnackbarOpenDetach(true);

        } catch (error) {
            console.error('Error detaching office:', error);

            // Trigger the error Snackbar
            setSnackbarSeverityDetach('error');
            setSnackbarMessageDetach('Failed to detach the asset. Please try again.');
            setSnackbarOpenDetach(true);

            // Optionally, set other error dialogs if needed
            setErrorDialogContent1('Error detaching office. Please try again.');
            setErrorDialogOpen1(true);
        }
    };


    const handleViewDetails = (office) => {
        setselectedOfficeDetails(office);
        setViewDialogOpen(true);
    };

    const handleMenuClick = (event, officeId) => {
        setAnchorEl(event.currentTarget);
        setCurrentOfficeId(officeId);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setCurrentOfficeId(null);
    };



    const handleMenuItemClick = (action) => {
        switch (action) {
            case 'view':
                handleViewDetails(office.find(o => o.id === currentOfficeId));
                break;
            case 'edit':
                if (role === 'Admin') {
                    navigate(`/utils/util-edit-office/${currentOfficeId}`);
                } else {
                    console.error('User does not have permission to edit.');
                }
                break;
            case 'demap':
                setDetachOfficeId1(currentOfficeId);
                setDetachDialogOpen1(true);
                break;
            case 'delete':
                handleDeleteConfirmationOpen(currentOfficeId);
                break;
            default:
                break;
        }
        handleMenuClose();
    };


    const filteredOffice = office.filter((office) =>
        getAssetname(office.Asset_id).toLowerCase().includes(searchText.toLowerCase()) ||
        (office.location || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (office.created_by || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (office.last_Checkhed || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (office.updated_by || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (office.asset_status || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (office.last_Checkhed || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (office.status || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (office.is_neglated !== undefined ? office.is_neglated.toString().toLowerCase() : '').includes(searchText.toLowerCase()) ||
        (office.is_active !== undefined ? office.is_active.toString().toLowerCase() : '').includes(searchText.toLowerCase())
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

        // Navigate to different pages based on the selected log
        if (log === 'log1') {
            navigate('/utils/util-office-logs');
        } else if (log === 'log2') {
            navigate('/utils/util-demap');
        } else if (log === 'log3') {
            navigate('/utils/util-delete-officetable');
        }
    };


    const handleErrorDialogClose = () => {
        setErrorDialogOpen(false);
    };

    const handleAddButtonClick = () => {
        navigate('/utils/util-add-office');
    };


    return (
        <MainCard title="Office Asset Details">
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
                        sx={{ mr: 2, width: '200px' }}
                    >
                        <MenuItem value="" disabled>
                            Dropdown
                        </MenuItem>
                        <MenuItem value="log1">Office Logs</MenuItem>
                        <MenuItem value="log2">Detached Assets</MenuItem>
                        <MenuItem value="log3">Deleted Assets</MenuItem>
                    </Select>
                    <Button className="add" variant="contained" color="primary"
                        onClick={handleAddButtonClick}
                    >
                        + Add Office Asset
                    </Button>
                </Box>

            </Box>

            <TableContainer>
                <Table>
                    <TableHead style={{ backgroundColor: '#f4effe' }}>
                        <TableRow>
                            <TableCell align="center">Asset Name</TableCell>
                            <TableCell align="center">Location</TableCell>
                            <TableCell align="center">Usage Status</TableCell>
                            <TableCell align="center">Condition Status</TableCell>
                            <TableCell align="center">Created By</TableCell>
                            <TableCell align="center">Last Checked</TableCell>


                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredOffice.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((office) => (
                            <TableRow key={office.id}>

                                <TableCell align="center" style={{ color: highlightSearchText(getAssetname(office.Asset_id)) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(getAssetname(office.Asset_id)) || 'Empty'}
                                </TableCell>


                                <TableCell align="center" style={{ color: highlightSearchText(office.location) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.location) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(office.asset_status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.asset_status) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(office.status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.status) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(office.created_by) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.created_by) || 'Empty'}
                                </TableCell>



                                <TableCell align="center" style={{ color: highlightSearchText(office.last_Checkhed) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.last_Checkhed) || 'Empty'}
                                </TableCell>



                                {/* <TableCell align="center" style={{ color: highlightSearchText(office.asset_status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.asset_status) || 'Empty'}
                                </TableCell> */}

                                <TableCell align="center">
                                    <IconButton onClick={(e) => handleMenuClick(e, office.id)}>
                                        <MoreVertIcon />
                                    </IconButton>
                                    <Menu
                                        anchorEl={anchorEl}
                                        open={openMenu}
                                        onClose={handleMenuClose}
                                    >
                                        <MenuItem onClick={() => handleMenuItemClick('view')}>View</MenuItem>
                                        <MenuItem onClick={() => handleMenuItemClick('edit')}>Update</MenuItem>
                                        <MenuItem onClick={() => handleMenuItemClick('demap')}>Detach</MenuItem>
                                        <MenuItem onClick={() => handleMenuItemClick('delete')}>Delete</MenuItem>
                                    </Menu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <TablePagination
                    component="div"
                    count={filteredOffice.length}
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
                sx={{ '& .MuiDialog-paper': { width: '25%', height: '57%' } }}
            >
                <DialogTitle sx={{ fontSize: '30px', textAlign: 'center' }}>Office Asset Details</DialogTitle>
                <DialogContent>
                    {selectedOfficeDetails && (
                        <TableContainer component={Paper}>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Asset Name</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left"> {getAssetname(selectedOfficeDetails?.Asset_id)}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Location</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.location}</TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Condition Status</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.status}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Created By</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.created_by}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Usage Status</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.asset_status}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Last Checked On</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.last_Checkhed}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Updated By</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.updated_by}</TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Created At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedOfficeDetails.created_at)}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Last Updated At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedOfficeDetails.modified_at)}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Mapped</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">
                                            {selectedOfficeDetails.is_active ? "YES" : "NO"}
                                        </TableCell>
                                    </TableRow>

                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </DialogContent>
            </Dialog>


            <>
                <Snackbar
                    open={snackbarOpendelete}
                    autoHideDuration={6000}
                    onClose={handleSnackbarCloseDelete}
                    anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // Position Snackbar at top-right
                >
                    <Alert
                        onClose={handleSnackbarCloseDelete}
                        severity={snackbarSeveritydelete} // 'success' or 'error'
                        sx={{
                            width: '100%',
                            backgroundColor: snackbarSeveritydelete === 'error' ? 'red' : 'green', // Red for errors, green for success
                            color: 'white', // White text color
                            '& .MuiAlert-icon': {
                                color: 'white', // Icon color
                            },
                            '& .MuiAlert-message': {
                                color: 'white', // Message color
                            },
                        }}
                    >
                        {snackbarMessagedelete}
                    </Alert>
                </Snackbar>


                <Dialog
                    className="deletepopup"
                    open={deleteConfirmationOpen}
                    onClose={(_, reason) => {
                        if (reason !== 'backdropClick') {
                            handleDeleteConfirmationClose();
                        }
                    }}
                    maxWidth="sm"
                    fullWidth
                    PaperProps={{
                        sx: {
                            minHeight: '300px',
                            maxHeight: '80vh',
                        },
                    }}
                >
                    <DialogTitle style={{ textAlign: 'center' }}>
                        {/* Optionally add title here */}
                    </DialogTitle>
                    <DialogContent>
                        <Box display="flex" flexDirection="column" alignItems="center">
                            <div
                                style={{
                                    backgroundColor: 'white',
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: '16px',
                                    border: '5px solid red',
                                }}
                            >
                                <CloseIcon style={{ color: 'red', fontSize: '45px', fontWeight: 'bold' }} />
                            </div>

                            <DialogContentText
                                style={{ fontSize: '30px', color: 'black', fontWeight: 'bold', marginTop: '10px' }}
                            >
                                Delete?
                            </DialogContentText>

                            <Grid container spacing={2} marginTop="10px">
                                <Grid item xs={12} sm={12}>
                                    <label htmlFor='updatedBy1' style={{ fontWeight: 'bold' }}>
                                        Updated By
                                        <span className="text-danger" style={{ color: 'red' }}> *</span>
                                    </label>
                                    <TextField
                                        value={updatedBy}
                                        onChange={(e) => {
                                            let input = e.target.value;
                                            input = input.replace(/[^a-zA-Z\s-_]/g, '');
                                            input = input.slice(0, 25);
                                            setUpdatedBy(input);
                                        }}
                                        fullWidth
                                        style={{ marginBottom: '16px' }}
                                        required
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <label htmlFor='assetStatus1' style={{ fontWeight: 'bold' }}>
                                        Asset Status
                                        <span className="text-danger" style={{ color: 'red' }}> *</span>
                                    </label>
                                    <FormControl fullWidth>
                                        <Select
                                            value={assetStatus}
                                            onChange={(e) => setAssetStatus(e.target.value)}
                                            fullWidth
                                            required
                                        >
                                            <MenuItem value="" disabled>
                                                <em>Select Status</em>
                                            </MenuItem>
                                            <MenuItem value="Free To Assign">Free To Assign</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            </Grid>

                            <Box display="flex" alignItems="center" marginTop="20px">
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={isNeglected}
                                            onChange={(e) => setIsNeglected(e.target.checked)}
                                            name="is_neglated"
                                            color="primary"
                                        />
                                    }
                                    sx={{ marginRight: 2 }}
                                />
                                <DialogContentText style={{ fontSize: '20px' }}>
                                    Are you sure you want to delete this asset?
                                </DialogContentText>
                            </Box>
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button className="cancel1" onClick={handleDeleteConfirmationClose} color="primary">
                            Cancel
                        </Button>
                        <Button
                            className="delete"
                            onClick={() => handleDeleteoffice(deletingOfficeId, isNeglected, updatedBy, assetStatus)}
                            color="error"
                            autoFocus
                            disabled={!updatedBy || !assetStatus || !isNeglected}
                        >
                            Delete
                        </Button>
                    </DialogActions>
                </Dialog>

            </>

            <Dialog
                open={detachDialogOpen1}
                onClose={(_, reason) => {
                    if (reason !== 'backdropClick') {
                        setDetachDialogOpen1(false);
                    }
                }}
                aria-labelledby="detach-dialog-title"
            >
                <DialogTitle><h1>Detach Office Asset</h1></DialogTitle>

                <DialogContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={12}>
                            <label htmlFor='updatedBy1' style={{ fontWeight: 'bold' }}>
                                Updated By
                                <span className="text-danger" style={{ color: 'red' }}> *</span>
                            </label>
                            <TextField
                                fullWidth
                                value={updatedBy1}
                                onChange={(e) => {
                                    let input = e.target.value;

                                    input = input.replace(/[^a-zA-Z\s-_]/g, '');

                                    input = input.slice(0, 25);
                                    setUpdatedBy1(input);
                                }}
                                required
                            />
                        </Grid>


                        <Grid item xs={12} sm={12}>
                            <label htmlFor='assetStatus1' style={{ fontWeight: 'bold' }}>
                                Asset Status
                                <span className="text-danger" style={{ color: 'red' }}> *</span>
                            </label>
                            <FormControl fullWidth>
                                <Select
                                    value={assetStatus1}
                                    onChange={(e) => setAssetStatus1(e.target.value)}
                                    required
                                >
                                    <MenuItem value="" disabled>
                                        <em>Select Status</em>
                                    </MenuItem>
                                    <MenuItem value="Free To Assign">Fress To Assign</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <label htmlFor="is_active" style={{ fontWeight: 'bold' }}>
                                Detach this office asset?
                                <span className="text-danger" style={{ color: 'red' }}> *</span>
                            </label>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={!isActive1}
                                        onChange={(e) => setIsActive1(!e.target.checked)}
                                        required
                                    />
                                }
                            />
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button className='no' onClick={() => setDetachDialogOpen1(false)}>No</Button>
                    <Button
                        className='yes'
                        onClick={() => handleDetach(detachOfficeId1)}
                        color="primary"
                        disabled={!updatedBy1 || !assetStatus1 || isActive1}
                    >
                        Yes
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar for Success and Error Messages */}
            <Snackbar
                open={snackbarOpenDetach}
                autoHideDuration={6000}
                onClose={handleCloseSnackbarDetach}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseSnackbarDetach}
                    severity={snackbarSeverityDetach} // 'success' or 'error'
                    sx={{
                        width: '100%',
                        backgroundColor: snackbarSeverityDetach === 'error' ? 'red' : 'green',
                        color: 'white',
                        '& .MuiAlert-icon': {
                            color: 'white',
                        },
                        '& .MuiAlert-message': {
                            color: 'white',
                        },
                    }}
                >
                    {snackbarMessageDetach}
                </Alert>
            </Snackbar>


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

export default OfficeTable;

