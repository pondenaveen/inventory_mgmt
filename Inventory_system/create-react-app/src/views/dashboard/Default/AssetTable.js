import React, { useState, useEffect } from 'react';
import {
  Table, TableContainer, TableHead, TableBody, TableRow, TableCell, TablePagination, TextField,
  Box, Checkbox,
} from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import api from '../../../api.js';
import './../../utilities/Typography.css';


const AssetTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchText, setSearchText] = useState('');

  const [notifications, setNotifications] = useState([]);

  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    fetchnotifications();
  }, []);

  const fetchnotifications = async () => {
    try {
      const response = await api.get('/tracks/alerts');
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  const handleRowCheckboxChange = (notificationsId) => {
    const selectedIndex = selectedRows.indexOf(notificationsId);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, notificationsId);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1)
      );
    }

    setSelectedRows(newSelected);
  };

  const isSelected = (notificationsId) => selectedRows.indexOf(notificationsId) !== -1;

  const filterednotifications = notifications.filter(notifications =>
    // notifications.notifications_name.toLowerCase().includes(searchText.toLowerCase()) ||
    // notifications.host_address.toLowerCase().includes(searchText.toLowerCase()) ||
    // notifications.port_number.toLowerCase().includes(searchText.toLowerCase()) ||
    // notifications.protocol.toLowerCase().includes(searchText.toLowerCase()) ||
    notifications.is_active.toString().toLowerCase().includes(searchText.toLowerCase())
  );


  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelectedRows = filterednotifications.map((notifications) => notifications.id);
      setSelectedRows(newSelectedRows);
    } else {
      setSelectedRows([]);
    }
  };

  const highlightSearchText = (text) => {
    if (!searchText) {
      return text;
    }

    const regex = new RegExp(`(${searchText})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
      return regex.test(part) ? (
        <span key={index} style={{
          backgroundColor: 'rgb(252, 252, 114)', fontWeight: 'bold',
          borderRadius: '6px', padding: '4px'
        }}>{part}</span>
      ) : part;
    });
  };


  // // Function to apply styles based on status
  // const getStatusStyles = (status) => {
  //   let backgroundColor, color, width;
  //   switch (status) {
  //     case 'active':
  //       backgroundColor = 'rgb(0, 255, 0, 0.2)';
  //       color = 'green';
  //       width = '134px';
  //       break;

  //     case 'moved-out':
  //       backgroundColor = 'rgb(254, 227, 158)';
  //       color = 'rgb(218, 159, 10)';
  //       width = '133px'
  //       break;

  //     case 'within a minute':
  //       backgroundColor = 'rgb(255, 0, 0, 0.2)';
  //       color = 'red';
  //       break;

  //     case 'within 5 minutes':
  //       backgroundColor = 'rgb(255, 0, 0, 0.2)';
  //       color = 'red';
  //       break;

  //     case 'within 1 hour':
  //       backgroundColor = 'rgb(255, 0, 0, 0.2)';
  //       color = 'red';
  //       break;

  //     case 'thefted':
  //       backgroundColor = 'rgb(255, 0, 0, 0.2)';
  //       color = 'red';
  //       width = '140px';
  //       break;

  //     default:
  //       backgroundColor = 'inherit';
  //       color = 'inherit';
  //       break;
  //   }
  //   return { backgroundColor, color, width };
  // };


  return (
    <MainCard title="Alerts">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ width: '250px' }}>
          <TextField
            label="Search"
            variant="outlined"
            fullWidth
            margin="normal"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
        </Box>
      </Box>

      <TableContainer>
        <Table>
          <TableHead style={{ backgroundColor: '#f4effe' }}>
            <TableRow>
              <TableCell align="center">
                <Checkbox
                  checked={selectedRows.length === filterednotifications.length}
                  onChange={handleSelectAllClick}
                />
              </TableCell>
              <TableCell align="center">Asset name</TableCell>
              <TableCell align="center">Real Tag Id</TableCell>
              <TableCell align="center">Tag Name</TableCell>
              <TableCell align="center">Floor Name</TableCell>
              <TableCell align="center">Room Name</TableCell>
              <TableCell align="center">Asset Status</TableCell>
              <TableCell align="center">Reader Name</TableCell>
              <TableCell align="center">Reader Status</TableCell>
              <TableCell align="center">Timestamp</TableCell>
              {/* Modified At */}
            </TableRow>
          </TableHead>

          <TableBody>
            {filterednotifications.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(notifications => (
              <TableRow key={notifications.asset_name}>
                <TableCell align="center" style={{ width: '20px' }}>
                  <Checkbox
                    checked={isSelected(notifications.id)}
                    onChange={() => handleRowCheckboxChange(notifications.id)}
                  />
                </TableCell>
                <TableCell align="center" style={{ color: highlightSearchText(notifications.asset_name) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.asset_name) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.real_tag_id) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.real_tag_id) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.tag_name) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.tag_name) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.floor) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.floor) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.reader_name) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.reader_name) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.status) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.status) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.site) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.site) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.building) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.building) || 'Empty'}
                </TableCell>

                <TableCell align="center" style={{ color: highlightSearchText(notifications.building) ? 'inherit' : 'lightgray' }}>
                  {highlightSearchText(notifications.building) || 'Empty'}
                </TableCell>

                
{/* 
                <TableCell align="center">
                  <span style={{
                    backgroundColor: notifications.is_active ? 'rgb(196, 255, 196)' : 'rgb(251, 217, 217)',
                    color: notifications.is_active ? 'green' : 'red',
                    padding: '8px 0',
                    width: '80px',
                    display: 'inline-block',
                    textAlign: 'center',
                    borderRadius: '4px',
                    fontWeight: 'bold'
                  }}>
                    {notifications.is_active ? 'Enable' : 'Disable'}
                  </span>
                </TableCell> */}


              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={filterednotifications.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
      />

    </MainCard >
  );
};

export default AssetTable;


