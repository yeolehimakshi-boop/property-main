import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, ShieldCheck, FlaskConical } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../features/auth/useAuth';
import { Button } from '../common/Button';

export function AdminTopbar({ onOpenMenu, title = 'Dashboard' }) {
  const { user, logout, isFirebaseConfigured } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    toast.success('Signed out successfully.');
    navigate('/admin/login', { replace: true });
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#E5E9E6] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#18221F] hover:bg-[#F1F4F2] lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="truncate text-lg font-semibold text-[#18221F] sm:text-xl">{title}</h1>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span
          className={
            isFirebaseConfigured
              ? 'hidden items-center gap-1.5 rounded-full border border-[#C6E8D8] bg-[#E9F6F0] px-2.5 py-1 text-xs font-medium text-[#1C6B4B] sm:inline-flex'
              : 'hidden items-center gap-1.5 rounded-full border border-[#F2DCB1] bg-[#FDF4E4] px-2.5 py-1 text-xs font-medium text-[#9A6516] sm:inline-flex'
          }
          title={
            isFirebaseConfigured
              ? 'Connected to live Firebase Firestore & Auth'
              : 'Running in local Demo Mode. Configure .env.local to connect Firebase.'
          }
        >
          {isFirebaseConfigured ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Live Firebase
            </>
          ) : (
            <>
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              Demo Mode
            </>
          )}
        </span>

        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-[#18221F] leading-tight">
            {user?.displayName || 'Administrator'}
          </p>
          <p className="text-[11px] text-[#68736E] leading-tight">{user?.email}</p>
        </div>

        <Button variant="secondary" size="sm" onClick={handleLogout}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Sign Out</span>
        </Button>
      </div>
    </header>
  );
}
