import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopbar } from './AdminTopbar';

function getPageTitle(pathname) {
  if (pathname === '/admin') return 'Overview Dashboard';
  if (pathname === '/admin/properties/new') return 'Add Property';
  if (pathname.endsWith('/edit')) return 'Edit Property';
  if (pathname.startsWith('/admin/properties')) return 'Property Management';
  if (pathname.startsWith('/admin/inquiries/')) return 'Inquiry Details';
  if (pathname.startsWith('/admin/inquiries')) return 'Inquiry Management';
  if (pathname.startsWith('/admin/customers')) return 'Customers';
  if (pathname.startsWith('/admin/settings')) return 'Settings';
  return 'Admin Portal';
}

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const title = getPageTitle(pathname);

  return (
    <div className="min-h-screen bg-[#F7F8F6]">
      <AdminSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <AdminTopbar title={title} onOpenMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
