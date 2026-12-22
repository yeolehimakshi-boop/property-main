import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { AdminLayout } from '../components/layout/AdminLayout';
import { AdminRoute } from './routeGuards/AdminRoute';
import { PublicOnlyRoute } from './routeGuards/PublicOnlyRoute';

// Public pages
import { HomePage } from '../pages/public/HomePage';
import { PropertiesPage } from '../pages/public/PropertiesPage';
import { PropertyDetailsPage } from '../pages/public/PropertyDetailsPage';
import { AboutPage } from '../pages/public/AboutPage';
import { ServicesPage } from '../pages/public/ServicesPage';
import { ContactPage } from '../pages/public/ContactPage';
import { NotFoundPage } from '../pages/public/NotFoundPage';

// Admin pages
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { DashboardPage } from '../pages/admin/DashboardPage';
import { AdminPropertiesPage } from '../pages/admin/AdminPropertiesPage';
import { AddPropertyPage } from '../pages/admin/AddPropertyPage';
import { EditPropertyPage } from '../pages/admin/EditPropertyPage';
import { AdminInquiriesPage } from '../pages/admin/AdminInquiriesPage';
import { InquiryDetailsPage } from '../pages/admin/InquiryDetailsPage';
import { AdminCustomersPage } from '../pages/admin/AdminCustomersPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/properties', element: <PropertiesPage /> },
      { path: '/properties/:propertyId', element: <PropertyDetailsPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/login', element: <Navigate to="/admin/login" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [{ path: '/admin/login', element: <AdminLoginPage /> }],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'properties', element: <AdminPropertiesPage /> },
          { path: 'properties/new', element: <AddPropertyPage /> },
          { path: 'properties/:id/edit', element: <EditPropertyPage /> },
          { path: 'inquiries', element: <AdminInquiriesPage /> },
          { path: 'inquiries/:id', element: <InquiryDetailsPage /> },
          { path: 'customers', element: <AdminCustomersPage /> },
          { path: 'settings', element: <AdminSettingsPage /> },
          { path: '*', element: <Navigate to="/admin" replace /> },
        ],
      },
    ],
  },
]);
