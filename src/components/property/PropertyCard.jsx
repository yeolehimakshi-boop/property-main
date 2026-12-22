import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, ArrowRight, Star } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import {
  getCoverImage,
  getLocationLabel,
  getPropertyStatusMeta,
  getPropertyTypeLabel,
} from '../../features/properties/propertyUtils';
import { cn } from '../../utils/validators';

export function PropertyCard({ property }) {
  const cover = getCoverImage(property);
  const statusMeta = getPropertyStatusMeta(property.status);
  const typeLabel = getPropertyTypeLabel(property.propertyType);
  const locationLabel = getLocationLabel(property);
  const specs = property.specifications || {};

  return (
    <article className="card-surface card-surface-hover group flex h-full flex-col overflow-hidden">
      <Link
        to={`/properties/${property.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ECEFED]"
      >
        <img
          src={cover.url}
          alt={cover.alt || property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full bg-[#122620]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
            {property.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C7A66A] px-2.5 py-1 text-[11px] font-semibold text-[#18221F]">
                <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                Featured
              </span>
            )}
          </div>
          <span
            className={cn(
              'inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm',
              statusMeta.className,
            )}
          >
            {statusMeta.label}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-lg font-bold text-[#173F35]">
            {formatCurrency(property.price?.amount, property.price?.currency, property.price?.unit)}
          </p>
          <span className="rounded-md bg-[#F3F5F3] px-2 py-0.5 text-[11px] font-medium text-[#56615C]">
            {typeLabel}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-1 text-base font-semibold text-[#18221F] group-hover:text-[#173F35] transition-colors">
          <Link to={`/properties/${property.id}`}>{property.title}</Link>
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#68736E]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A948F]" aria-hidden="true" />
          <span className="line-clamp-1">{locationLabel}</span>
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5E9E6] pt-3.5 text-xs font-medium text-[#4D5853]">
          {specs.bedrooms > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#68736E]" aria-hidden="true" />
              {specs.bedrooms} Bed{specs.bedrooms > 1 ? 's' : ''}
            </span>
          )}
          {specs.bathrooms > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-[#68736E]" aria-hidden="true" />
              {specs.bathrooms} Bath{specs.bathrooms > 1 ? 's' : ''}
            </span>
          )}
          {specs.area > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#68736E]" aria-hidden="true" />
              {Number(specs.area).toLocaleString('en-IN')} {specs.areaUnit || 'sqft'}
            </span>
          )}
        </div>

        <div className="mt-4 pt-1">
          <Link
            to={`/properties/${property.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173F35] transition-colors hover:text-[#102F28]"
          >
            View Details
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
