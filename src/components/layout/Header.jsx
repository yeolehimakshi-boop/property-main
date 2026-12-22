import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { cn } from '../../utils/validators';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-200',
        overHero
          ? 'bg-gradient-to-b from-[#0F241E]/75 via-[#0F241E]/40 to-transparent text-white'
          : 'border-b border-[#E5E9E6] bg-white/95 text-[#18221F] backdrop-blur-md shadow-[0_1px_12px_rgba(24,34,31,0.05)]',
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="EstatePro home" className="shrink-0">
          <BrandLogo inverted={overHero} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  overHero
                    ? isActive
                      ? 'bg-white/15 text-white'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                    : isActive
                      ? 'bg-[#EAF1EE] text-[#173F35]'
                      : 'text-[#4B5651] hover:bg-[#F3F5F3] hover:text-[#18221F]',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className={cn(
              'text-sm font-medium transition-colors px-2.5 py-1.5 rounded-lg',
              overHero
                ? 'text-white/80 hover:text-white hover:bg-white/10'
                : 'text-[#68736E] hover:text-[#18221F] hover:bg-[#F3F5F3]',
            )}
          >
            Admin
          </Link>
          <Link
            to="/properties"
            className={cn(
              'inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition-colors',
              overHero
                ? 'bg-[#C7A66A] text-[#18221F] hover:bg-[#D4B67E]'
                : 'bg-[#173F35] text-white hover:bg-[#102F28]',
            )}
          >
            Explore Properties
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors md:hidden cursor-pointer',
            overHero
              ? 'text-white hover:bg-white/15'
              : 'text-[#18221F] hover:bg-[#F1F4F2]',
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E5E9E6] bg-white px-4 pb-6 pt-3 text-[#18221F] shadow-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-[#EAF1EE] text-[#173F35]'
                      : 'text-[#44504A] hover:bg-[#F3F5F3]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/admin"
              className="rounded-xl px-4 py-3 text-base font-medium text-[#68736E] hover:bg-[#F3F5F3]"
            >
              Admin Portal
            </NavLink>
          </nav>
          <Link
            to="/contact"
            className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-[#173F35] text-sm font-medium text-white hover:bg-[#102F28]"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  );
}
