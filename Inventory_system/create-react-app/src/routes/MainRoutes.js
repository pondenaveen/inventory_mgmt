import React from 'react';
import { lazy } from 'react';
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';

// Dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

const UtilsAssetTable = Loadable(lazy(() => import('views/utilities/AssetTable')));
const UtilsAssetAssign = Loadable(lazy(() => import('views/utilities/AssetAssign')));
const UtilsUserTable = Loadable(lazy(() => import('views/utilities/UserTable')));

const UtilsAddAsset = Loadable(lazy(() => import('views/utilities/AddAsset')));
const UtilsAddUser = Loadable(lazy(() => import('views/utilities/AddUser')));
const UtilsAddOffice = Loadable(lazy(() => import('views/utilities/OfficeAdd')));

const UtilsEditAsset = Loadable(lazy(() => import('views/utilities/EditAsset')));
const UtilsEditUser = Loadable(lazy(() => import('views/utilities/EditUser')));
const UtilsEditOffice = Loadable(lazy(() => import('views/utilities/OfficeEdit')));

const UtilsAssetLogs = Loadable(lazy(() => import('views/utilities/AssetLogs')));
const UtilsUserLogs = Loadable(lazy(() => import('views/utilities/UserLogs')));
const UtilsOfficeLogs = Loadable(lazy(() => import('views/utilities/OfficeLogs')));

const UtilsAssetImport = Loadable(lazy(() => import('views/utilities/AssetImport')));
const UtilsUserImport = Loadable(lazy(() => import('views/utilities/UserImport')));

const UtilsEmpTable = Loadable(lazy(() => import('views/utilities/EmpTable')));
const UtilsOfficeTable = Loadable(lazy(() => import('views/utilities/OfficeTable')));
const UtilsClientTabl = Loadable(lazy(() => import('views/utilities/ClientTable')));

const UtilsOfficeDemapTable = Loadable(lazy(() => import('views/utilities/OfficeDemapTable')));

const UtilsAssetDelete = Loadable(lazy(() => import('views/utilities/AssetDelete')));
const UtilsUserDelete = Loadable(lazy(() => import('views/utilities/UserDelete')));
const UtilsOfficeDelete = Loadable(lazy(() => import('views/utilities/OfficeDelete')));

// Main routing
const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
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
          path: 'util-asset-registration',
          element: < UtilsAssetTable />
        },

        {
          path: 'util-add-asset',
          element: < UtilsAddAsset />
        },

        {
          path: 'util-edit-asset/:assetId',
          element: <UtilsEditAsset />
        },

        {
          path: 'util-asset-logs',
          element: <UtilsAssetLogs />
        },

        {
          path: 'util-asset-import',
          element: <UtilsAssetImport />
        },

        {
          path: 'util-asset-assign',
          element: <UtilsAssetAssign />
        },

        {
          path: 'util-add-office',
          element: <UtilsAddOffice />
        },

        {
          path: 'util-user-reg',
          element: <UtilsUserTable />
        },

        {
          path: 'util-add-user',
          element: <UtilsAddUser />
        },

        {
          path: 'util-edit-user/:userId',
          element: <UtilsEditUser />
        },

        {
          path: 'util-user-logs',
          element: <UtilsUserLogs />
        },

        {
          path: 'util-office-logs',
          element: <UtilsOfficeLogs />
        },

        {
          path: 'util-user-import',
          element: <UtilsUserImport />
        },

        {
          path: 'util-emp-table',
          element: <UtilsEmpTable />
        },

        {
          path: 'util-office-table',
          element: <UtilsOfficeTable />
        },

        {
          path: 'util-client-table',
          element: <UtilsClientTabl />
        },

        {
          path: 'util-delete-table',
          element: <UtilsAssetDelete />
        },

        {
          path: 'util-delete-usertable',
          element: <UtilsUserDelete />
        },

        {
          path: 'util-delete-officetable',
          element: <UtilsOfficeDelete />
        },

        {
          path: 'util-edit-office/:officeId',
          element: <UtilsEditOffice />
        },

        {
          path: 'util-demap',
          element: <UtilsOfficeDemapTable />
        },



      ]
    },

  ]
};

export default MainRoutes;