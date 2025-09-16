import {
  IconTypography, IconPalette, IconShadow, IconWindmill, IconUser, IconMap, IconForms, IconReportAnalytics,
  IconArrowsMove, IconLayout, IconAlertOctagon, IconCurrentLocation, IconRoad, IconEdit, IconTag, IconDoor, IconTags,
  IconCalendarEvent, IconAsset, IconRegistered, IconSitemap
} from '@tabler/icons';
import AssignmentIndSharpIcon from '@mui/icons-material/AssignmentIndSharp';
import Inventory2SharpIcon from '@mui/icons-material/Inventory2Sharp';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';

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
  IconRoad, IconEdit, IconTag, IconDoor, IconTags, IconCalendarEvent, IconRegistered, IconAsset,
  IconSitemap, AssignmentIndSharpIcon, Inventory2SharpIcon, PersonSharpIcon
};



const utilities = {
  id: 'utilities',
  // title: 'Utilities',
  type: 'group',
  children: [
    {
      id: 'util-asset-registration',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Asset Stock</span>,
      type: 'item',
      url: '/utils/util-asset-registration',
      icon: icons.Inventory2SharpIcon,
      breadcrumbs: false
    },

    {
      id: 'util-asset-assign',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Asset Assign</span>,
      type: 'item',
      url: '/utils/util-asset-assign',
      icon: icons.AssignmentIndSharpIcon,
      breadcrumbs: false
    },

    {
      id: 'util-user-reg',
      title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>User Registration</span>,
      type: 'item',
      url: '/utils/util-user-reg',
      icon: icons.PersonSharpIcon,
      breadcrumbs: false
    },

  ]
};

export default utilities;