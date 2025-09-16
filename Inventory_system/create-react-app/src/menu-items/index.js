// import dashboard from './dashboard';
// import utilities from './utilities';
// import './Menu.css';
// import Settings from './Settings';
// import dashboard2 from './dashboard2';


// const menuItems = {
//   items: [dashboard, dashboard2, utilities, Settings]
// };

// export default menuItems;



import dashboard from './dashboard';
import utilities from './utilities';

import dashboard2 from './dashboard2';
import utilities2 from './utilities2';


// Get user role from local storage
const userRole = localStorage.getItem('userRole');
// console.log('User Role from Local Storage:', userRole);

// Define the roles and their corresponding permissions
const rolesAndPermissions = {
  Admin: [dashboard, utilities],
  User: [dashboard2, utilities2]
};

// Get the menu items based on the user's role
const menuItems = {
  items: rolesAndPermissions[userRole] || [] // Default to an empty array if userRole is not found
};

export default menuItems;
