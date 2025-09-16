import React from 'react';
import { lazy } from 'react';
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
 
// Dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard2/Default')));
 
// Utilities routing
const UtilsShadow2 = Loadable(lazy(() => import('views/utilities/Shadow2')));
 
const UtilsMovement2 = Loadable(lazy(() => import('views/utilities/Movement2')));
const UtilsTracking = Loadable(lazy(() => import('views/utilities/Tracking')));
const UtilsLayoutView = Loadable(lazy(() => import('views/utilities/LayoutView')));
const UtilsAlerts = Loadable(lazy(() => import('views/utilities/Alerts')));
 
const UtilsCalender2 = Loadable(lazy(() => import('views/utilities/Calender2')));
 
 
 
 
// Main routing
const MainRoutes2 = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard2',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
 
    {
      path: 'utils',
      children: [
        {
          path: 'util-layout_view',
          element: <UtilsLayoutView />
        },
     
        {
          path: 'util-shadow2',
          element: <UtilsShadow2 />
        },
        {
          path: 'util-movement2',
          element: <UtilsMovement2 />
        },
        {
          path: 'util-tracking',
          element: <UtilsTracking />
        },
        {
          path: 'util-alerts',
          element: <UtilsAlerts />
        },
 
        {
          path: 'util-tracking',
          element: <UtilsTracking />
        },
 
        {
          path: 'util-calender2',
          element: <UtilsCalender2 />
        },
 
 
     
      ]
    },
   
   
 
  ]
};
 
 
 
export default MainRoutes2;