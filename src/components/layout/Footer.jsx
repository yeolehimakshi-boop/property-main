import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useBusinessSettings } from '../../hooks/useBusinessSettings';

export function Footer() {
  const { settings } = useBusinessSettings();

  return (
    <footer className="bg-[#122620] text-white/85">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <BrandLogo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Thoughtfully curated residential apartments, private villas, and commercial spaces backed by transparent real-estate advisory.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#DFC48E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/properties" className="text-white/75 transition-colors hover:text-white">
                  All Properties
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?purpose=sale"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Homes for Sale
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?purpose=rent"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?type=commercial"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Commercial Spaces
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#DFC48E]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-white/75 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/75 transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/75 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-white/60 transition-colors hover:text-white">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#DFC48E]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C7A66A]" aria-hidden="true" />
                <span>{settings.openingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {settings.businessName}. All rights reserved.</p>
          <p>{settings.reraNote}</p>
        </div>
      </div>
    </footer>
  );
}
