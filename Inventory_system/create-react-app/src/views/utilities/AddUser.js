import React, { useState } from 'react';
import {
    TextField, Button, Grid, Snackbar,
    InputLabel, FormControl, Select, MenuItem, Alert
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import api from './../../api.js';
import { useNavigate } from 'react-router-dom';


const AddUser = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        password: '',
        dept: '',
        email: '',
        emp_id: '',
        mobile: '',
        dob: '',
        doj: '',
        gender: '',
        role: '',
        position: '',
        is_active: false
    });
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [dobSnackbarOpen, setDobSnackbarOpen] = useState(false);
    const [dobSnackbarMessage, setDobSnackbarMessage] = useState('');
    const [dobSnackbarSeverity, setDobSnackbarSeverity] = useState('error');
    const navigate = useNavigate();
    const [emailError, setEmailError] = useState('');

    const today = new Date();
    const minDOJDate = new Date(2015, 0, 1).toISOString().split('T')[0];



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

            await api.post('/users/', {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                password: formData.password,
                dept: formData.dept,
                emp_id: formData.emp_id,
                mobile: formData.mobile,
                dob: formData.dob,
                doj: formData.doj,
                gender: formData.gender,
                role: formData.role,
                position: formData.position,
                is_active: formData.is_active,
            });
            setSnackbarMessage('User added successfully!');
            setSnackbarSeverity('success');
            setSnackbarOpen(true);
            navigate('/utils/util-user-reg');
        } catch (error) {
            setSnackbarMessage('User already exist!');
            setSnackbarSeverity('error');
            setSnackbarOpen(true);
            console.error('Error adding user:', error);
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
    };

    return (
        <MainCard title="Add New User">
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2} sx={{ padding: 2 }}>
                    <Grid item xs={12} sm={1}>
                        <InputLabel htmlFor="Title"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Title
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth>
                            <Select
                                name="Title"
                                // value={formData.Title}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Title</em>
                                </MenuItem>
                                <MenuItem value="miss">Miss</MenuItem>
                                <MenuItem value="mr">Mr</MenuItem>
                                <MenuItem value="mrs">Mrs</MenuItem>
                                <MenuItem value="ms">Ms</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={5}>
                        <label htmlFor="first_name"
                            style={{ fontWeight: "bold" }}>
                            First Name<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="first_name"
                            value={formData.first_name}
                            onChange={(e) => {
                                let input = e.target.value;
                                if (!/^[a-zA-Z]/.test(input)) {
                                    input = input.substring(1);
                                }
                                input = input.replace(/[^a-zA-Z\s]/g, '');
                                input = input.slice(0, 25);
                                setFormData({ ...formData, first_name: input });
                            }}
                            required
                        />
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="last_name"
                            style={{ fontWeight: "bold" }}>
                            Last Name<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="last_name"
                            value={formData.last_name}
                            onChange={(e) => {
                                let input = e.target.value;
                                if (!/^[a-zA-Z]/.test(input)) {
                                    input = input.substring(1);
                                }
                                input = input.replace(/[^a-zA-Z\s]/g, '');
                                input = input.slice(0, 25);
                                setFormData({ ...formData, last_name: input });
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="email"
                            style={{ fontWeight: "bold" }}>
                            Email<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="email"
                            value={formData.email}
                            onChange={(e) => {
                                handleChange(e);
                                const enteredEmail = e.target.value.trim();
                                if (enteredEmail !== '') {
                                    const isValidEmail = /^[a-z0-9+_][a-z0-9+_.-]*@[a-z0-9.-]+\.[a-z]{2,}$/.test(enteredEmail);
                                    if (!isValidEmail) {
                                        if (!/^[a-z0-9+_]/.test(enteredEmail)) {
                                            setEmailError('Invalid email: must start with a lowercase letter, number, +, or _');
                                        } else {
                                            setEmailError('Invalid email format');
                                        }
                                    } else {
                                        setEmailError('');
                                    }
                                } else {
                                    setEmailError('');
                                }
                            }}
                            required
                        />
                        {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="password"
                            style={{ fontWeight: "bold" }}>
                            Password<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="mobile"
                            style={{ fontWeight: "bold" }}>
                            Mobile Number<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="mobile"
                            value={formData.mobile}
                            onChange={(e) => {
                                let enteredNumber = e.target.value.replace(/\D/g, '');
                                if (enteredNumber.length > 10) {
                                    enteredNumber = enteredNumber.slice(0, 10);
                                }
                                setFormData(prevState => ({
                                    ...prevState,
                                    mobile: enteredNumber
                                }));
                            }}

                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="dob" style={{ fontWeight: "bold" }}>
                            Date Of Birth
                        </label>
                        <TextField
                            type="date"
                            variant="outlined"
                            fullWidth
                            name="dob"
                            value={formData.dob}
                            onChange={(event) => {
                                const { name, value } = event.target;
                                const today = new Date();
                                const minAgeDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
                                const selectedDate = new Date(value);

                                if (selectedDate > minAgeDate) {
                                    setDobSnackbarMessage('Must be at least 18 years old.');
                                    setDobSnackbarSeverity('warning');
                                    setDobSnackbarOpen(true);
                                    return;
                                }

                                setDobSnackbarMessage('');
                                setFormData((prevFormData) => ({
                                    ...prevFormData,
                                    [name]: value,
                                }));
                            }}
                            InputProps={{
                                inputProps: {
                                    max: today.toISOString().split('T')[0],
                                },
                                // Trigger calendar popup on focus
                                onFocus: (event) => event.target.showPicker(),
                            }}
                        />
                        {/* Snackbar for Date Of Birth validation */}
                        <Snackbar
                            open={dobSnackbarOpen}
                            autoHideDuration={6000}
                            onClose={() => setDobSnackbarOpen(false)}
                            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                        >
                            <Alert
                                onClose={() => setDobSnackbarOpen(false)}
                                severity={dobSnackbarSeverity}
                                sx={{
                                    width: '100%',
                                    backgroundColor: '#E4A11B', // Red background color for errors
                                    color: 'white', // White text color
                                    '& .MuiAlert-icon': {
                                        color: 'white', // Icon color
                                    },
                                    '& .MuiAlert-message': {
                                        color: 'white', // Message color
                                    },
                                }}
                            >
                                {dobSnackbarMessage}
                            </Alert>
                        </Snackbar>
                    </Grid>


                    <Grid item xs={12} sm={6}>
                        <label htmlFor="doj" style={{ fontWeight: "bold" }}>
                            Date Of Joining<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            type="date"
                            variant="outlined"
                            fullWidth
                            name="doj"
                            value={formData.doj}
                            onChange={(event) => {
                                const { name, value } = event.target;


                                setFormData((prevFormData) => ({
                                    ...prevFormData,
                                    [name]: value,
                                }));
                            }}
                            InputProps={{
                                inputProps: {
                                    min: minDOJDate, // Restrict dates before January 1, 2015
                                    max: today.toISOString().split('T')[0], // Restrict future dates
                                },
                                // Trigger calendar popup on focus
                                onFocus: (event) => event.target.showPicker(),
                            }}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <label htmlFor="emp_id"
                            style={{ fontWeight: "bold" }}>
                            Employee Id<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </label>
                        <TextField
                            variant="outlined"
                            fullWidth
                            name="emp_id"
                            value={formData.emp_id}
                            onChange={(e) => {
                                let input = e.target.value.slice(0, 10);
                                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                                setFormData({ ...formData, emp_id: input });
                            }}
                            required
                        />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="dept"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Department<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="dept"
                                value={formData.dept}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Department</em>
                                </MenuItem>
                                <MenuItem value="Admin">Admin</MenuItem>
                                <MenuItem value="AUTOCAD">AUTOCAD</MenuItem>
                                <MenuItem value="AV">AV</MenuItem>
                                <MenuItem value="Finance">Finance</MenuItem>
                                <MenuItem value="HR">HR</MenuItem>
                                <MenuItem value="IBMS">IBMS</MenuItem>
                                <MenuItem value="IOT">IOT</MenuItem>
                                <MenuItem value="IT">IT</MenuItem>
                                <MenuItem value="Marketing">Marketing</MenuItem>
                                <MenuItem value="Office Help">Office Help</MenuItem>
                                <MenuItem value="Operations">Operations</MenuItem>
                                <MenuItem value="Presales">Presales</MenuItem>
                                <MenuItem value="Projects">Projects</MenuItem>
                                <MenuItem value="Sales">Sales</MenuItem>
                                <MenuItem value="UX/UI">UX/UI</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="position"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Designation
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Designation</em>
                                </MenuItem>
                                <MenuItem value="Accountant">Accountant</MenuItem>
                                <MenuItem value="Admin">Admin</MenuItem>
                                <MenuItem value="Assistant">Assistant</MenuItem>
                                <MenuItem value="CEO">CEO</MenuItem>
                                <MenuItem value="Designer">Designer</MenuItem>
                                <MenuItem value="Developer">Developer</MenuItem>
                                <MenuItem value="Director">Director</MenuItem>
                                <MenuItem value="Engineer">Engineer</MenuItem>
                                <MenuItem value="Intern">Intern</MenuItem>
                                <MenuItem value="Lead">Lead</MenuItem>
                                <MenuItem value="Manager">Manager</MenuItem>
                                <MenuItem value="Project Manager">Project Manager</MenuItem>
                                <MenuItem value="Senior Developer">Senior Developer</MenuItem>
                                <MenuItem value="Senior Engineer">Senior Engineer</MenuItem>
                                <MenuItem value="Trainee Engineer">Trainee Engineer</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="role"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Role<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Role</em>
                                </MenuItem>
                                <MenuItem value="Admin">Admin</MenuItem>
                                <MenuItem value="User">User</MenuItem>

                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <InputLabel htmlFor="gender"
                            style={{ fontWeight: "bold", color: "black" }}>
                            Gender<span className="text-danger" style={{ color: 'red' }}> *</span>
                        </InputLabel>
                        <FormControl variant="outlined" fullWidth required>
                            <Select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                displayEmpty
                            >

                                <MenuItem value="" disabled>
                                    <em>Select Gender</em>
                                </MenuItem>
                                <MenuItem value="Female">Female</MenuItem>
                                <MenuItem value="Male">Male</MenuItem>
                                <MenuItem value="Prefer_not_to_say">Prefer Not To Say</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* <Grid item xs={6}>
                        <label htmlFor="is_active">
                            Activate User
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

            {/* <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                message={snackbarMessage}
                action={
                    <Button color="inherit" onClick={handleCloseSnackbar}>
                        Close
                    </Button>
                }
                severity={snackbarSeverity}
            /> */}

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // Position Snackbar at top-right
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbarSeverity} // 'success' or 'error'
                    sx={{
                        width: '100%',
                        backgroundColor: snackbarSeverity === 'error' ? 'red' : 'green', // Red for errors, green for success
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

export default AddUser;


