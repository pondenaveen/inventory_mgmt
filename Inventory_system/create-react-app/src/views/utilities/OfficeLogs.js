import React, { useState, useEffect } from 'react';
import {
    Table, TableContainer, TableHead, TableBody, TableRow, TableCell, TablePagination, TextField, Box,
    Dialog, DialogTitle, DialogContent, MenuItem,
    Select, Paper

} from '@mui/material';

import MainCard from 'ui-component/cards/MainCard';
import api from '../../api.js';
import './../utilities/Typography.css';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import './../utilities/Typography.css'
import axios from 'axios';
import { IconButton } from '@mui/material';
import { format } from 'date-fns';

const OfficeLogs = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchText, setSearchText] = useState('');
    const [office, setOffice] = useState([]);
    const [role, setRole] = useState(null); // eslint-disable-line no-unused-vars
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [selectedOfficeDetails, setselectedOfficeDetails] = useState(null);
    const navigate = useNavigate();
    const [errorDialogOpen, setErrorDialogOpen] = useState(false); // eslint-disable-line no-unused-vars
    const [errorDialogContent, setErrorDialogContent] = useState(''); // eslint-disable-line no-unused-vars
    const [selectedLog, setSelectedLog] = React.useState(''); // eslint-disable-line no-unused-vars
    const [slectedAsset, setSelectedAsset] = useState([]);  // eslint-disable-line no-unused-vars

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

                console.error('Unauthorized. Redirecting to login...');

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
            const token = localStorage.getItem('accessToken');
            if (!token) {
                throw new Error('Authentication token is missing.');
            }
            const response = await axios.get('http://164.52.197.111:8000/office/logs/Offices', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOffice(response.data);
        } catch (error) {
            console.error('Error fetching office:', error);

            if (error.response && error.response.status === 401) {
                console.error('Unauthorized. Redirecting to login...');
                navigate('/pages/login/login3');
            } else {

                setErrorDialogContent('Error fetching office. Please try again.');
                setErrorDialogOpen(true);
            }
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

    const handleViewDetails = (office) => {
        setselectedOfficeDetails(office);
        setViewDialogOpen(true);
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
        if (log === 'log1') {
            navigate('/utils/util-office-table');
        } else if (log === 'log2') {
            navigate('/utils/util-demap');
        } else if (log === 'log3') {
            navigate('/utils/util-delete-officetable');
        }
    };


    return (
        <MainCard title="Office Assets Logs">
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
                        <MenuItem value="log1">Asset Details</MenuItem>
                        <MenuItem value="log2">Detached Assets</MenuItem>
                        <MenuItem value="log3">Deleted Assets</MenuItem>
                    </Select>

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

                            <TableCell align="center">Time Stamp</TableCell>
                            <TableCell align="center">View</TableCell>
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

                                <TableCell align="center" style={{ color: highlightSearchText(office.status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.status) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(office.asset_status) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.asset_status) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(office.created_by) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.created_by) || 'Empty'}
                                </TableCell>



                                <TableCell align="center" style={{ color: highlightSearchText(office.last_Checkhed) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(office.last_Checkhed) || 'Empty'}
                                </TableCell>


                                <TableCell align="center" style={{ color: highlightSearchText(office.created_at) ? 'inherit' : 'lightgray' }}>
                                    {office.created_at
                                        ? format(new Date(office.created_at), "dd-MM-yyyy hh:mm a")
                                        : 'Empty'
                                    }
                                </TableCell>

                                <TableCell align="center">
                                    <IconButton onClick={() => handleViewDetails(office)}>
                                        <VisibilityIcon />
                                    </IconButton>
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
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Status</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.status}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Created By</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedOfficeDetails.created_by}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Asset Status</TableCell>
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


        </MainCard>
    );
};

export default OfficeLogs;


