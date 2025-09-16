import React, { useState, useEffect } from 'react';
import {
    Table, TableContainer, TableHead, TableBody, TableRow, TableCell, TablePagination, TextField, Button, Box,
    Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText, FormControlLabel, Checkbox,
    Select, MenuItem, Paper

} from '@mui/material';
// import AuthFooter from 'ui-component/cards/AuthFooter';
import { IconButton } from '@mui/material';

import MainCard from 'ui-component/cards/MainCard';
import api from '../../api.js';
import './../utilities/Typography.css';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import { format } from 'date-fns';
import './../utilities/Typography.css'
import axios from 'axios';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const UserTable = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchText, setSearchText] = useState('');
    const [user, setUser] = useState([]);
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
    const [deletingUserId, setdelingUserId] = useState(null);
    const [role, setRole] = useState(null); // Add state for role
    const [isNeglected, setIsNeglected] = useState(false);
    // const [selectedUserId, setselectedUserid] = useState(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [selectedUserdetails, setSelectedUserdetails] = useState(null);
    const [errorDialogOpen, setErrorDialogOpen] = useState(false);
    const [errorDialogContent, setErrorDialogContent] = useState('');
    const navigate = useNavigate();
    const [selectedLog, setSelectedLog] = React.useState('');


    useEffect(() => {
        fetchUserRole();
    }, []);
    const fetchUserRole = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            const response = await axios.get('http://164.52.197.111:8000/users/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRole(response.data.role);
        } catch (error) {
            console.error('Error fetching user role:', error);
            if (error.response && error.response.status === 401) {
                // Handle unauthorized error (e.g., redirect to login)
                console.error('Unauthorized. Redirecting to login...');
                // Optionally redirect to login
                navigate('/pages/login/login3');
            } else {
                setErrorDialogContent('Error fetching user role. Please try again.');
                setErrorDialogOpen(true);
            }
        }
    };

    useEffect(() => {
        fetchuser();
    }, []);

    const fetchuser = async () => {
        try {
            const response = await api.get('/users/');
            setUser(response.data);
        } catch (error) {
            ``
            console.error('Error fetching user:', error);
        }
    };


    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleDeleteConfirmationOpen = (id) => {
        setdelingUserId(id);
        setDeleteConfirmationOpen(true);
    };

    const handleDeleteConfirmationClose = () => {
        setDeleteConfirmationOpen(false);
        setdelingUserId(null);
    };

    const handleDeleteUser = async (id, isNeglected) => {
        try {
            const token = localStorage.getItem('accessToken');

            // Ensure the token exists before making the request
            if (!token) {
                throw new Error('Authentication token is missing.');
            }

            // Correctly send the token in the headers
            await axios.put(
                `http://164.52.197.111:8000/users/is_neglated/${id}`,
                { is_neglated: isNeglected }, // Pass the data separately
                {
                    headers: { Authorization: `Bearer ${token}` }, // Token in the headers
                }
            );

            // Handle UI changes (e.g., removing the user from the list, closing the dialog)
            setUser(user.filter((s) => s.id !== id));
            handleDeleteConfirmationClose(); // Close the confirmation dialog after updating
        } catch (error) {
            console.error('Error updating user:', error);
            if (error.response && error.response.status === 400) {
                setErrorDialogContent('The user is associated with other entities. Please remove those associations first.');
                setErrorDialogOpen(true);
            } else {
                setErrorDialogContent('Error updating user. Please try again.');
                setErrorDialogOpen(true);
            }
        }
    };


    const handleViewDetails = (user) => {
        setSelectedUserdetails(user);
        setViewDialogOpen(true);
    };


    const filteredUser = user.filter((user) =>
        (user.first_name || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (user.last_name || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (user.dept || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (user.position || '').toString().toLowerCase().includes(searchText.toLowerCase()) ||
        (user.emp_id || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (user.role || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (user.email || '').toLowerCase().includes(searchText.toLowerCase()) ||
        (user.is_neglated !== undefined ? user.is_neglated.toString().toLowerCase() : '').includes(searchText.toLowerCase()) ||
        (user.is_active !== undefined ? user.is_active.toString().toLowerCase() : '').includes(searchText.toLowerCase())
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
            navigate('/utils/util-user-logs');
        } else if (log === 'log3') {
            navigate('/utils/util-delete-usertable');
        }
    };


    const handleImportIconClick = () => {
        // Navigate to the import page
        navigate('/utils/util-user-import');
    };

    const handleErrorDialogClose = () => {
        setErrorDialogOpen(false);
    };

    const handleAddButtonClick = () => {
        navigate('/utils/util-add-user'); // Navigate to the Add user page
    };

    const handleEditButtonClick = (id) => {

        console.log('User role:', role); // Debugging line
        if (role === 'Admin') {
            navigate(`/utils/util-edit-user/${id}`);
        } else {
            console.error('User does not have permission to edit.');
        }
    };


    return (
        <MainCard title="User Details">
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
                        <MenuItem value="log1">User Logs</MenuItem>
                        {/* <MenuItem value="log2">Import Users</MenuItem> */}
                        <MenuItem value="log3">Deleted Users</MenuItem>
                    </Select>
                    <Button className="add" variant="contained" color="primary"
                        onClick={handleAddButtonClick}
                    >
                        + Add User
                    </Button>

                    <IconButton className='bupload' onClick={handleImportIconClick} sx={{ mr: 2 }}>
                        <CloudUploadIcon />
                    </IconButton>
                </Box>

            </Box>

            <TableContainer>
                <Table>
                    <TableHead style={{ backgroundColor: '#f4effe' }}>
                        <TableRow>
                            <TableCell align="center">User Name</TableCell>
                            <TableCell align="center">Email</TableCell>
                            <TableCell align="center">Department</TableCell>
                            <TableCell align="center">Designation</TableCell>
                            <TableCell align="center">Empolyee Id</TableCell>
                            <TableCell align="center">Role</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredUser.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((user) => (
                            <TableRow key={user.id}>
                                <TableCell align="center" style={{ color: highlightSearchText(`${user.first_name} ${user.last_name}`) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(`${user.first_name} ${user.last_name}`) || 'Empty'}
                                </TableCell>


                                <TableCell align="center" style={{ color: highlightSearchText(user.email) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(user.email) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(user.dept) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(user.dept) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(user.position) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(user.position) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(user.emp_id) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(user.emp_id) || 'Empty'}
                                </TableCell>

                                <TableCell align="center" style={{ color: highlightSearchText(user.role) ? 'inherit' : 'lightgray' }}>
                                    {highlightSearchText(user.role) || 'Empty'}
                                </TableCell>

                                <TableCell align="center">
                                    <IconButton onClick={() => handleEditButtonClick(user.id)}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton onClick={() => handleDeleteConfirmationOpen(user.id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                    <IconButton onClick={() => handleViewDetails(user)}>
                                        <VisibilityIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <TablePagination
                    component="div"
                    count={filteredUser.length}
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
                sx={{ '& .MuiDialog-paper': { width: '30%', height: '61%' } }}
            >
                <DialogTitle sx={{ fontSize: '30px', textAlign: 'center' }}>User Details</DialogTitle>
                <DialogContent>
                    {selectedUserdetails && (
                        <TableContainer component={Paper}>
                            <Table>

                                <TableBody>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>User Name</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.first_name} {selectedUserdetails.last_name}</TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Email</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.email}</TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Department</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.dept}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Employee Id</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.emp_id}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Mobile Number</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.mobile}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Date Of Birth</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.dob}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Date Of Joining</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.doj}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Designation</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.position}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Gender</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.gender}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Role</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{selectedUserdetails.role}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Created At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedUserdetails.created_at)}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="left" style={{ fontWeight: "bold" }}>Last Updated At</TableCell>
                                        <TableCell align="center">:</TableCell>
                                        <TableCell align="left">{formatDate(selectedUserdetails.modified_at)}</TableCell>
                                    </TableRow>

                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </DialogContent>
            </Dialog>


            {/* <Dialog open={deleteConfirmationOpen} onClose={handleDeleteConfirmationClose}>
                <DialogTitle>Delete Confirmation</DialogTitle>
                <DialogContent>
                    <DialogContentText>Are you sure you want to delete this user?</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteConfirmationClose} color="primary">
                        Cancel
                    </Button>
                    <Button
                        onClick={() => handleDeleteuser(deletingUserId)}
                        color="error"
                        autoFocus
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog> */}

            <Dialog
                className="deletepopup"
                open={deleteConfirmationOpen}
                onClose={(_, reason) => {
                    if (reason !== 'backdropClick') {
                        handleDeleteConfirmationClose();
                    }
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
                            style={{ fontSize: '30px', color: 'black', fontWeight: 'bold', marginTop: '20px' }}
                        >
                            Delete?
                        </DialogContentText>

                        {/* Box to contain the checkbox and the confirmation text side by side */}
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
                                // label removed as per request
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
                        onClick={() => handleDeleteUser(deletingUserId, isNeglected)}
                        color="error"
                        autoFocus
                        disabled={!isNeglected} // Disable if checkbox is not checked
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


export default UserTable;


