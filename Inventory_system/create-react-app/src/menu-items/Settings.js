// assets
import { IconSettingsAutomation } from '@tabler/icons';

// constant
const icons = {
    IconSettingsAutomation
};

// ==============================|| EXTRA Settings MENU ITEMS ||============================== //
const Settings = {
    id: 'Settings',
    type: 'group',
    children: [
        {
            id: 'authentication',
            title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Settings</span>,
            type: 'collapse',
            icon: icons.IconSettingsAutomation,

            children: [
                {
                    id: 'user-details',
                    title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>User Details</span>,
                    type: 'item',
                    url: '/Settings/user/user-details'
                },

                {
                    id: 'building-details',
                    title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Location</span>,
                    type: 'item',
                    url: '/Settings/building/building-details'
                },

                // {
                //     id: 'layout-configuration',
                //     title: <span style={{ fontFamily: 'Poppins, sans-serif' }}>Layout Config</span>,
                //     type: 'item',
                //     url: '/Settings/configuration/layout-configuration'
                // }
            ]
        }
    ]
};

export default Settings;

