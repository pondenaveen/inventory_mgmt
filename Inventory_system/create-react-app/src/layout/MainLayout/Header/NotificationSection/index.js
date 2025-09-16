// import { useState, useRef, useEffect } from 'react';
// import { Box, ButtonBase, Typography, Popper, Avatar, Badge } from '@mui/material';
// import { IconBell } from '@tabler/icons';
// import { useNavigate, useLocation } from 'react-router-dom';
// import './../../../../views/utilities/Typography.css';
// import api from './../../../../api.js';

// const NotificationSection = () => {
//   const [open, setOpen] = useState(false);
//   const [notificationCount, setNotificationCount] = useState(0);
//   const [userRole, setUserRole] = useState('');
//   const anchorRef = useRef(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleToggle = () => {
//     setOpen((prevOpen) => !prevOpen);
//     navigate('/utils/util-alerts');
//   };

//   useEffect(() => {
//     const fetchUserRole = async () => {
//       try {
//         const response = await api.get('http://localhost:8000/users/me', {
//           headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
//         });
//         setUserRole(response.data.role);
//       } catch (error) {
//         console.error('Error fetching user role:', error);
//       }
//     };

//     const fetchNotificationCount = async () => {
//       try {
//         const response = await api.get('/tracks/count/');
//         setNotificationCount(response.data.alerts_count);
//       } catch (error) {
//         console.error('Error fetching notification count:', error);
//       }
//     };

//     fetchUserRole();
//     fetchNotificationCount();

//     const intervalId = setInterval(fetchNotificationCount, 60000);
//     return () => clearInterval(intervalId);
//   }, []);

//   // List of paths where the notification icon should be displayed
//   const allowedPaths = ['/dashboard/default', '/utils/util-asset-registration', '/utils/util-asset-assign',
//     '/utils/util-user-reg',];

//   // Conditionally render based on role and path
//   if (userRole !== 'Admin' || !allowedPaths.includes(location.pathname)) {
//     return null;
//   }

//   return (
//     <>
//       <Box>
//         <ButtonBase onClick={handleToggle}>
//           <Badge badgeContent={notificationCount} color="error">
//             <Avatar ref={anchorRef}>
//               <IconBell />
//             </Avatar>
//           </Badge>
//         </ButtonBase>
//       </Box>
//       <Popper open={open && notificationCount > 0} anchorEl={anchorRef.current} role={undefined}>
//         <Box sx={{ p: 1 }}>
//           <Typography variant="body1">Notification Count: {notificationCount}</Typography>
//         </Box>
//       </Popper>
//     </>
//   );
// };

// export default NotificationSection;



import { useState, useRef, useEffect } from 'react';
import { Box, ButtonBase, Typography, Popper, Badge } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import './../../../../views/utilities/Typography.css';
import api from './../../../../api.js';

const NotificationSection = () => {
  const [open, setOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [userRole, setUserRole] = useState('');
  const anchorRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
    navigate('/utils/util-alerts');
  };

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const response = await api.get('http://localhost:8000/users/me', {
          headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
        });
        setUserRole(response.data.role);
      } catch (error) {
        console.error('Error fetching user role:', error);
      }
    };

    const fetchNotificationCount = async () => {
      try {
        const response = await api.get('/tracks/count/');
        setNotificationCount(response.data.alerts_count);
      } catch (error) {
        console.error('Error fetching notification count:', error);
      }
    };

    fetchUserRole();
    fetchNotificationCount();

    const intervalId = setInterval(fetchNotificationCount, 60000);
    return () => clearInterval(intervalId);
  }, []);

  // List of paths where the notification icon should be displayed
  const allowedPaths = ['/dashboard/default', '/utils/util-asset-registration', '/utils/util-asset-assign',
    '/utils/util-user-reg',];

  // Conditionally render based on role and path
  if (userRole !== 'Admin' || !allowedPaths.includes(location.pathname)) {
    return null;
  }

  return (
    <>
      <Box>
        <ButtonBase onClick={handleToggle}>
          <Badge badgeContent={notificationCount} color="error">
            {/* Removed Avatar and IconBell */}
          </Badge>
        </ButtonBase>
      </Box>
      <Popper open={open && notificationCount > 0} anchorEl={anchorRef.current} role={undefined}>
        <Box sx={{ p: 1 }}>
          <Typography variant="body1">Notification Count: {notificationCount}</Typography>
        </Box>
      </Popper>
    </>
  );
};

export default NotificationSection;
