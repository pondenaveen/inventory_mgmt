// assets
import {
  IconTypography, IconPalette, IconShadow, IconWindmill, IconUser, IconMap, IconForms, IconReportAnalytics, IconArrowsMove,
  IconLayout, IconAlertOctagon, IconCurrentLocation, IconRoad, IconEdit, IconTag, IconDoor, IconTags, IconCalendarEvent
} from '@tabler/icons'; // Importing new icons for User Management and Tracking Asset
 
// constant
const icons = {
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill,
  IconUser,
  IconMap,
  IconForms,
  IconArrowsMove,
  IconReportAnalytics,
  IconLayout, IconAlertOctagon, IconCurrentLocation,
  IconRoad, IconEdit, IconTag, IconDoor, IconTags, IconCalendarEvent
};
 
// ==============================|| UTILITIES MENU ITEMS ||============================== //
 
const utilities2 = {
  id: 'utilities',
  // title: 'Utilities',
  type: 'group',
  children: [
    {
      id: 'util-movement2',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Asset Movement</span>,
      type: 'item',
      url: '/utils/util-movement2',
      icon: icons.IconArrowsMove, // Assigning new icon for Tracking Asset
      breadcrumbs: false
    },
 
 
 
    {
      id: 'util-shadow2',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Report</span>,
      type: 'item',
      url: '/utils/util-shadow2',
      icon: icons.IconReportAnalytics, // Assigning new icon for Tracking Asset
      breadcrumbs: false
    },
 
    {
      id: 'util-calender2',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Calender</span>,
      type: 'item',
      url: '/utils/util-calender2',
      icon: icons.IconCalendarEvent,
      breadcrumbs: false
    },
 
 
  ]
};
 
export default utilities2;