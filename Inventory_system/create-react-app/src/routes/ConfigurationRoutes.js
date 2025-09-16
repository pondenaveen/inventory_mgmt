import { lazy } from 'react';

// project imports
import Loadable from 'ui-component/Loadable';
import MinimalLayout from 'layout/MinimalLayout';


const ReaderDetails = Loadable(lazy(() => import('views/configuration/ReaderReg')));
const TagDetails = Loadable(lazy(() => import('views/configuration/TagReg')));

// const ConfigDetails = Loadable(lazy(() => import('views/settings/Layout_config')));
// ==============================|| AUTHENTICATION ROUTING ||============================== //

const ConfigurationRoutes = {
    path: '/',
    element: <MinimalLayout />,
    children: [
        {
            path: '/Configuration/reader/reader-details',
            element: <ReaderDetails />
        },
        {
            path: '/Configuration/tag/tag-details',
            element: <TagDetails />
        },
        // {
        //     path: '/Configuration/configuration/layout-configuration',
        //     element: <ConfigDetails />
        // }
    ]
};

export default ConfigurationRoutes;


