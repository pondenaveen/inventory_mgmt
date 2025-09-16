// assets
import {
  IconDashboard,
  IconDeviceDesktopAnalytics
} from '@tabler/icons';
import AnalyticsSharpIcon from '@mui/icons-material/AnalyticsSharp';

// constant
const icons = {
  IconDashboard,
  IconDeviceDesktopAnalytics, AnalyticsSharpIcon
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const dashboard = {
  id: 'dashboard',
  title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Dashboard</span>,
  type: 'group',
  children: [
    {
      id: 'default',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Executive Dashboard</span>,
      // title: 'Executive Dashboard',
      type: 'item',
      url: '/dashboard/default',
      icon: icons.AnalyticsSharpIcon,
      breadcrumbs: false,
    },


  ]
};

export default dashboard;


