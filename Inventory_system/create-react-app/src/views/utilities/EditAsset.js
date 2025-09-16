import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MainCard from 'ui-component/cards/MainCard';
import {
  TextField, Button, Grid, Snackbar, Alert, InputLabel, FormControl, Select, MenuItem
} from '@mui/material';
import api from './../../api.js';
import { useNavigate } from 'react-router-dom';
import './../utilities/Typography.css'

const EditAsset = () => {
  const { assetId } = useParams();
  const navigate = useNavigate()

  // State to hold asset data
  const [selectedAsset, setSelectedAsset] = useState({
    asset_name: '',
    make: '',
    model: '',
    serial_number: '',
    asset_type: '',
    remarks: '',
    asset_status: '',
    quantities: '',
    unit_cost: '',
    total_cost: '',
    vendor: '',
    lost_date: '',
    inward_date: '',
    warranty_date: '',
  });


  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  // const [isDisabled, setIsDisabled] = useState(false);
  const [loading, setLoading] = useState(false);  // eslint-disable-line no-unused-vars
  const today = new Date();

  // Effect to calculate total_cost whenever quantities or unit_cost changes
  useEffect(() => {
    const { quantities, unit_cost } = selectedAsset;
    const calculatedTotalCost = parseFloat(quantities) * parseFloat(unit_cost);
    if (!isNaN(calculatedTotalCost)) {
      setSelectedAsset((prevData) => ({
        ...prevData,
        total_cost: calculatedTotalCost.toFixed(2)
      }));
    }
  }, [selectedAsset.quantities, selectedAsset.unit_cost]);


  // Fetch asset data when component mounts
  useEffect(() => {
    const fetchAssetData = async () => {
      try {
        const response = await api.get(`/assets/${assetId}`);
        setSelectedAsset(response.data);
      } catch (err) {
        setError('Failed to fetch asset data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAssetData();
  }, [assetId]);

  // Handle input change
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSelectedAsset((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();  // Prevent the default form submission behavior
    setLoading(true);

    try {
      await api.put(`/assets/${assetId}`, selectedAsset);
      setSuccess(true);
      navigate('/utils/util-asset-registration');
    } catch (err) {
      setError('Failed to update asset. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <MainCard title="Update Asset">

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <label htmlFor="asset_name"
              style={{ fontWeight: "bold" }}>
              Asset Name<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="asset_name"
              name="asset_name"
              fullWidth

              value={selectedAsset?.asset_name || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 50);
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                setSelectedAsset({ ...selectedAsset, asset_name: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="make"
              style={{ fontWeight: "bold" }}>
              Make<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="make"
              name="make"
              fullWidth

              value={selectedAsset?.make || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 50);
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                setSelectedAsset({ ...selectedAsset, make: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="model"
              style={{ fontWeight: "bold" }}>
              Model
            </label>
            <TextField
              variant="outlined"
              id="model"
              name="model"
              fullWidth

              value={selectedAsset?.model || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 50);
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                setSelectedAsset({ ...selectedAsset, model: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="serial_number" style={{ fontWeight: "bold" }}>
              Serial Number<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="serial_number"
              name="serial_number"
              fullWidth

              value={selectedAsset?.serial_number || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 20);
                input = input.replace(/[^a-zA-Z0-9]/g, '');
                setSelectedAsset({ ...selectedAsset, serial_number: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="asset_type"
              style={{ fontWeight: "bold" }}>
              Asset Type<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="asset_type"
              name="asset_type"
              fullWidth

              value={selectedAsset?.asset_type || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 20);
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                setSelectedAsset({ ...selectedAsset, asset_type: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <InputLabel
              htmlFor="asset_status"
              style={{ fontWeight: "bold", color: "black" }}>
              Asset Status<span className="text-danger" style={{ color: 'red' }}> *</span>
            </InputLabel>
            <FormControl variant="outlined" fullWidth required>
              <Select
                id="asset_status" // Added id attribute for accessibility
                name="asset_status"
                value={selectedAsset?.asset_status || ''}
                onChange={handleInputChange} // Reusing the handleInputChange function
              >
                <MenuItem value="Free To Assign">Free To Assign</MenuItem>
                <MenuItem value="in_use">In Use</MenuItem>
                <MenuItem value="under_maintainance">Under Maintainance</MenuItem>
                <MenuItem value="lost">Lost</MenuItem>
                <MenuItem value="disposed">Disposed</MenuItem>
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
              id="quantities"
              name="quantities"
              fullWidth

              value={selectedAsset?.quantities || ''}
              onChange={(e) => {
                let enteredNumber = e.target.value.replace(/\D/g, '');
                if (enteredNumber.length > 5) {
                  enteredNumber = enteredNumber.slice(0, 5);
                }
                setSelectedAsset(prevState => ({
                  ...prevState,
                  quantities: enteredNumber
                }));
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <label htmlFor="unit_cost" style={{ fontWeight: "bold" }}>
              Unit Cost in INR<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="unit_cost"
              name="unit_cost"
              fullWidth

              value={selectedAsset?.unit_cost || ''}
              onChange={(e) => {
                let enteredValue = e.target.value.replace(/[^\d.]/g, ''); // Allow digits and a period
                if (enteredValue.split('.').length > 2) { // Prevent more than one period
                  enteredValue = enteredValue.replace(/\.+$/, ''); // Remove additional periods
                }
                if (enteredValue.split('.')[0].length > 5) { // Limit to 5 digits before the period
                  enteredValue = enteredValue.slice(0, 5) + (enteredValue.includes('.') ? '.' + enteredValue.split('.')[1] : '');
                }
                setSelectedAsset(prevState => ({
                  ...prevState,
                  unit_cost: enteredValue
                }));
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <label htmlFor="total_cost"
              style={{ fontWeight: "bold" }}>
              Total Cost in INR<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="total_cost"
              name="total_cost"
              fullWidth

              value={selectedAsset?.total_cost || ''}
              onChange={handleInputChange}
            // disabled={isDisabled}
            />
          </Grid>


          <Grid item xs={12} sm={6}>
            <label htmlFor="vendor"
              style={{ fontWeight: "bold" }}>
              Vendor Name
            </label>
            <TextField
              variant="outlined"
              id="vendor"
              name="vendor"
              fullWidth

              value={selectedAsset?.vendor || ''}
              onChange={(e) => {
                let input = e.target.value.slice(0, 50);
                input = input.replace(/[^a-zA-Z0-9\s-_]/g, '');
                setSelectedAsset({ ...selectedAsset, vendor: input });
              }}
            // disabled={isDisabled}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="inward_date" style={{ fontWeight: "bold" }}>
              Inward Date<span className="text-danger" style={{ color: 'red' }}> *</span>
            </label>
            <TextField
              variant="outlined"
              id="inward_date"
              name="inward_date"
              fullWidth
              value={selectedAsset?.inward_date || ''}
              onChange={handleInputChange}
              type="date"
              InputProps={{
                inputProps: {
                  max: today.toISOString().split('T')[0], // Restrict future dates
                },
                onFocus: (event) => event.target.showPicker(), // Show calendar on focus
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <label htmlFor="warranty_date" style={{ fontWeight: "bold" }}>
              Warranty Date
            </label>
            <TextField
              variant="outlined"
              id="warranty_date"
              name="warranty_date"
              fullWidth
              value={selectedAsset?.warranty_date || ''}
              onChange={handleInputChange}
              type="date"
              onFocus={(event) => event.target.showPicker()} // Show the calendar picker on focus
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <label htmlFor="lost_date" style={{ fontWeight: "bold" }}>
              Lost Date
            </label>
            <TextField
              variant="outlined"
              id="lost_date"
              name="lost_date"
              fullWidth
              value={selectedAsset?.lost_date || ''}
              onChange={handleInputChange}
              type="date"
              InputProps={{
                inputProps: {
                  max: today.toISOString().split('T')[0], // Restrict future dates
                },
                onFocus: (event) => event.target.showPicker(), // Show calendar on focus
              }}
            />
          </Grid>



          <Grid item xs={12} sm={6}>
            <label htmlFor="remarks" style={{ fontWeight: "bold" }}>
              Remarks
            </label>
            <TextField
              id="remarks"
              variant="outlined"
              name="remarks"
              fullWidth
              value={selectedAsset?.remarks || ''}
              onChange={handleInputChange}
              inputProps={{ maxLength: 250 }} // Set maximum length to 250 characters
            />
          </Grid>



          <Grid container justifyContent="flex-end">
            <Button className="update" variant="contained" color="primary" type="submit">
              Update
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
            Asset updated successfully!
          </Alert>
        </Snackbar>
      )}
    </MainCard>
  );
};

export default EditAsset;
