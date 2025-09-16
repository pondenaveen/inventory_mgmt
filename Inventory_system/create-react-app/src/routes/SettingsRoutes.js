import { lazy } from 'react';

// project imports
import Loadable from 'ui-component/Loadable';
import MinimalLayout from 'layout/MinimalLayout';


const UserDetails = Loadable(lazy(() => import('views/settings/User')));
const BuildingDetails = Loadable(lazy(() => import('views/settings/Building')));
const ConfigDetails = Loadable(lazy(() => import('views/settings/Layout_config')));
// ==============================|| AUTHENTICATION ROUTING ||============================== //

const SettingsRoutes = {
    path: '/',
    element: <MinimalLayout />,
    children: [
        {
            path: '/Settings/user/user-details',
            element: <UserDetails />
        },
        {
            path: '/Settings/building/building-details',
            element: <BuildingDetails />
        },
        {
            path: '/Settings/configuration/layout-configuration',
            element: <ConfigDetails />
        }
    ]
};

export default SettingsRoutes;


