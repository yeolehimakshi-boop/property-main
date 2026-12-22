import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { cn } from '../../utils/validators';

export function PublicLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F6]">
      <Header />
      <main className={cn('flex-1', !isHome && 'pt-20')}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
