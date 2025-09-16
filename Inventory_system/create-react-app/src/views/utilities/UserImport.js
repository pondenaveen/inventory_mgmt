import React, { useState } from 'react';
import { Button, Box, TextField, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MainCard from 'ui-component/cards/MainCard';
import axios from 'axios';
import UploadIcon from '@mui/icons-material/Upload';
import DownloadIcon from '@mui/icons-material/Download'; // Import the Download icon

const UserImport = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadStatus, setUploadStatus] = useState({ message: '', severity: '' });
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    const handleFileUpload = async () => {
        if (!selectedFile) {
            setUploadStatus({ message: 'Please select a file first.', severity: 'error' });
            setOpenSnackbar(true);
            return;
        }

        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            const token = localStorage.getItem('accessToken');
            await axios.post('http://164.52.197.111:8000/users/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`
                }
            });
            setUploadStatus({ message: 'File uploaded successfully!', severity: 'success' });
            setOpenSnackbar(true);
            navigate('/utils/util-user-reg');
        } catch (error) {
            console.error('Error uploading file:', error);
            if (error.response && error.response.status === 401) {
                console.error('Unauthorized. Redirecting to login...');
                navigate('/pages/login/login3');
            } else {
                setUploadStatus({ message: 'Error uploading file. Please try again.', severity: 'error' });
                setOpenSnackbar(true);
            }
        }
    };

    const handleDownloadTemplate = async () => {
        try {
            const response = await axios.get('http://164.52.197.111:8000/users/download', {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'user_template.csv');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Error downloading template:', error);
            setUploadStatus({ message: 'Error downloading template. Please try again.', severity: 'error' });
            setOpenSnackbar(true);
        }
    };

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    return (
        <MainCard title="User Import" sx={{ maxWidth: 1000, mx: 'auto', marginTop: 25, height: 280 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="file" style={{ fontWeight: "bold" }}>
                    Please Upload Your File<span style={{ color: 'red' }}> *</span>
                </label>
                <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<DownloadIcon />}
                    onClick={handleDownloadTemplate}
                >
                    Template
                </Button>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 3 }}>
                <TextField
                    type="file"
                    inputProps={{ accept: '.csv, .xls, .xlsx' }}
                    onChange={handleFileChange}
                    fullWidth
                    sx={{ marginBottom: 2 }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginTop: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleFileUpload}
                        startIcon={<UploadIcon />}
                    >
                        Upload
                    </Button>
                </Box>
            </Box>
            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={uploadStatus.severity} sx={{ width: '100%' }}>
                    {uploadStatus.message}
                </Alert>
            </Snackbar>
        </MainCard>
    );
};

export default UserImport;
