import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainCard from 'ui-component/cards/MainCard';
import { TextField, Button, Grid, Snackbar, Alert, InputLabel, FormControl, Select, MenuItem } from '@mui/material';
import axios from 'axios';
import './../utilities/Typography.css';

const EditUser = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  // State to hold user data
  const [selectedUser, setSelectedUser] = useState({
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
  });

  const [dobSnackbarOpen, setDobSnackbarOpen] = useState(false);
  const [dobSnackbarMessage, setDobSnackbarMessage] = useState('');
  const [dobSnackbarSeverity, setDobSnackbarSeverity] = useState('error');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);  // eslint-disable-line no-unused-vars
  const [emailError, setEmailError] = useState('');
  // Assuming you have the following variables defined in your component:
  const today = new Date();
  const minDOJDate = '2015-01-01'; // Restrict dates before January 1, 2015


  useEffect(() => {
    fetchUserData();
  }, [userId]);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await axios.get(`http://164.52.197.111:8000/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Set the user data directly
      setSelectedUser({
        first_name: response.data.first_name,
        last_name: response.data.last_name,
        email: response.data.email,
        dept: response.data.dept,
        emp_id: response.data.emp_id,
        mobile: response.data.mobile,
        dob: response.data.dob,
        doj: response.data.doj,
        gender: response.data.gender,
        role: response.data.role,
        position: response.data.position,
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
      if (error.response && error.response.status === 401) {
        navigate('/login');
      } else {
        setError('Error fetching user data. Please try again.');
      }
    }
  };

  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setSelectedUser((prevState) => ({
  //     ...prevState,
  //     [name]: value,
  //   }));
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('accessToken');
      await axios.put(`http://164.52.197.111:8000/users/${userId}`, selectedUser, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess(true);
      navigate('/utils/util-user-reg');
    } catch (error) {
      console.error('Failed to update user:', error);
      setError('Failed to update user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainCard title="Update User">
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={1}>
            <InputLabel htmlFor="Title"
              style={{ fontWeight: "bold", color: "black" }}>
              Title
            </InputLabel>
            <FormControl variant="outlined" fullWidth>
              <Select
                name="Title"
                // value={formData.Title}
                onChange={selectedUser.Title}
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
            <label htmlFor="first_name" style={{ fontWeight: 'bold' }}>
              First Name<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="first_name"
              name="first_name"
              fullWidth
              value={selectedUser.first_name || ''}
              onChange={(e) => {
                let input = e.target.value;
                input = input.replace(/[^a-zA-Z\s]/g, '');
                input = input.slice(0, 25);
                setSelectedUser((prevState) => ({
                  ...prevState,
                  first_name: input,
                }));
              }}

            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <label htmlFor="last_name" style={{ fontWeight: 'bold' }}>
              Last Name<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="last_name"
              name="last_name"
              fullWidth
              value={selectedUser.last_name || ''}
              onChange={(e) => {
                let input = e.target.value;
                input = input.replace(/[^a-zA-Z\s]/g, '');

                input = input.slice(0, 25);

                setSelectedUser((prevState) => ({
                  ...prevState,
                  last_name: input,
                }));
              }}
            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <label htmlFor="email" style={{ fontWeight: 'bold' }}>
              Email<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="email"
              name="email"
              fullWidth
              value={selectedUser.email || ''}
              onChange={(e) => {
                const enteredEmail = e.target.value.trim();
                // Update the form data
                setSelectedUser((prevState) => ({
                  ...prevState,
                  email: enteredEmail,
                }));


                // Email validation
                const isValidEmail = /^[a-z0-9+_][a-z0-9+_.-]*@[a-z0-9.-]+\.[a-z]{2,}$/.test(enteredEmail);
                if (enteredEmail !== '') {
                  if (!isValidEmail) {
                    setEmailError('Invalid email format');
                  } else {
                    setEmailError('');
                  }
                } else {
                  setEmailError('');
                }
              }}
              disabled
            />
            {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
          </Grid>


          <Grid item xs={12} sm={6}>
            <label htmlFor="mobile" style={{ fontWeight: 'bold' }}>
              Mobile Number<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="mobile"
              name="mobile"
              fullWidth
              value={selectedUser.mobile || ''}
              onChange={(e) => {
                let enteredNumber = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
                if (enteredNumber.length > 10) {
                  enteredNumber = enteredNumber.slice(0, 10); // Limit to 10 digits
                }
                setSelectedUser((prevState) => ({
                  ...prevState,
                  mobile: enteredNumber
                }));
              }}

            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <label htmlFor="dob" style={{ fontWeight: 'bold' }}>
              Date Of Birth
            </label>
            <TextField
              variant="outlined"
              type="date"
              id="dob"
              name="dob"
              fullWidth
              value={selectedUser.dob || ''}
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
                setSelectedUser((prevUser) => ({
                  ...prevUser,
                  [name]: value,
                }));
              }}
              InputProps={{
                inputProps: {
                  max: new Date().toISOString().split('T')[0], // Restrict future dates
                },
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
                  backgroundColor: '#E4A11B', // Warning color
                  color: 'white',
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
            <label htmlFor="doj" style={{ fontWeight: 'bold' }}>
              Date Of Joining<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              type="date"
              id="doj"
              name="doj"
              fullWidth
              value={selectedUser.doj || ''}
              onChange={(event) => {
                const { name, value } = event.target;

                // Update selectedUser if the date is valid
                setSelectedUser((prevSelectedUser) => ({
                  ...prevSelectedUser,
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
            <label htmlFor="emp_id" style={{ fontWeight: 'bold' }}>
              Employee Id<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="emp_id"
              name="emp_id"
              fullWidth
              value={selectedUser.emp_id || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 10); // Limit input length to 10 characters
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, ''); // Remove invalid characters
                setSelectedUser(prevState => ({
                  ...prevState,
                  emp_id: input
                }));
              }}
              required
            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <InputLabel htmlFor="dept" style={{ fontWeight: "bold", color: "black" }}>
              Department<span className="text-danger" style={{ color: 'red' }}> *</span>
            </InputLabel>
            <FormControl variant="outlined" fullWidth required>
              <Select
                name="dept"
                value={selectedUser.dept || ''}
                onChange={(e) => {
                  setSelectedUser(prevState => ({
                    ...prevState,
                    dept: e.target.value
                  }));
                }}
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
            <InputLabel htmlFor="position" style={{ fontWeight: "bold", color: "black" }}>
              Designation<span className="text-danger" style={{ color: 'red' }}> *</span>
            </InputLabel>
            <FormControl variant="outlined" fullWidth required>
              <Select
                name="position"
                value={selectedUser.position || ''}
                onChange={(e) => {
                  setSelectedUser(prevState => ({
                    ...prevState,
                    position: e.target.value
                  }));
                }}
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
            <InputLabel htmlFor="role" style={{ fontWeight: "bold", color: "black" }}>
              Role<span className="text-danger" style={{ color: 'red' }}> *</span>
            </InputLabel>
            <FormControl variant="outlined" fullWidth required>
              <Select
                name="role"
                value={selectedUser.role || ''}
                onChange={(e) => {
                  setSelectedUser(prevState => ({
                    ...prevState,
                    role: e.target.value
                  }));
                }}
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
            <InputLabel htmlFor="gender" style={{ fontWeight: "bold", color: "black" }}>
              Gender
            </InputLabel>
            <FormControl variant="outlined" fullWidth>
              <Select
                name="gender"
                value={selectedUser.gender || ''}
                onChange={(e) => {
                  setSelectedUser(prevState => ({
                    ...prevState,
                    gender: e.target.value
                  }));
                }}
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


          <Grid container justifyContent="flex-end">
            <Button className="update" variant="contained" color="primary" type="submit">
              Update User
            </Button>
          </Grid>
        </Grid>
      </form>

      {error && (
        <Snackbar open autoHideDuration={6000} onClose={() => setError('')}>
          <Alert onClose={() => setError('')} severity="error" sx={{ width: '100%' }}>
            {error}
          </Alert>
        </Snackbar>
      )}

      {success && (
        <Snackbar open autoHideDuration={6000} onClose={() => setSuccess(false)}>
          <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
            User updated successfully!
          </Alert>
        </Snackbar>
      )}
    </MainCard>
  );
};

export default EditUser;
