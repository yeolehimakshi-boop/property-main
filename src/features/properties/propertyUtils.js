import {
  PROPERTY_TYPES,
  PROPERTY_STATUSES,
  FURNISHING_OPTIONS,
  PUBLIC_ELIGIBLE_STATUSES,
} from '../../lib/constants';
import { toDate } from '../../utils/formatDate';

export function getPropertyTypeLabel(value) {
  return PROPERTY_TYPES.find((t) => t.value === value)?.label || 'Property';
}

export function getPropertyStatusMeta(status) {
  switch (status) {
    case 'available':
      return {
        label: 'Available',
        className: 'bg-[#E9F6F0] text-[#1C6B4B] border-[#C6E8D8]',
      };
    case 'under_offer':
      return {
        label: 'Under Offer',
        className: 'bg-[#FDF4E4] text-[#9A6516] border-[#F2DCB1]',
      };
    case 'sold':
      return {
        label: 'Sold',
        className: 'bg-[#F0F2F1] text-[#45504B] border-[#D8DFDB]',
      };
    case 'rented':
      return {
        label: 'Rented',
        className: 'bg-[#F0F2F1] text-[#45504B] border-[#D8DFDB]',
      };
    case 'archived':
      return {
        label: 'Archived',
        className: 'bg-[#FCECEC] text-[#A23535] border-[#F3CACA]',
      };
    default:
      return {
        label: PROPERTY_STATUSES.find((s) => s.value === status)?.label || 'Unknown',
        className: 'bg-[#F0F2F1] text-[#45504B] border-[#D8DFDB]',
      };
  }
}

export function getFurnishingLabel(value) {
  return FURNISHING_OPTIONS.find((f) => f.value === value)?.label || '—';
}

export function getCoverImage(property) {
  const images = Array.isArray(property?.images) ? property.images : [];
  if (images.length === 0) {
    return {
      url: '/images/properties/hero-residence.jpg',
      alt: property?.title || 'EstatePro property',
    };
  }
  const sorted = [...images].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return sorted[0];
}

export function getLocationLabel(property) {
  const loc = property?.location;
  if (!loc) return 'Location pending';
  if (loc.displayAddress) return loc.displayAddress;
  return [loc.locality, loc.city].filter(Boolean).join(', ') || 'Location pending';
}

export function isPublicProperty(property) {
  return (
    property?.visibility === 'published' && PUBLIC_ELIGIBLE_STATUSES.includes(property?.status)
  );
}

export function filterAndSortProperties(properties, filters = {}) {
  const {
    search = '',
    type = '',
    purpose = '',
    status = '',
    minPrice = '',
    maxPrice = '',
    visibility = '',
    sort = 'newest',
  } = filters;

  const q = search.trim().toLowerCase();
  const min = minPrice !== '' && minPrice !== null ? Number(minPrice) : null;
  const max = maxPrice !== '' && maxPrice !== null ? Number(maxPrice) : null;

  const filtered = properties.filter((p) => {
    if (visibility && p.visibility !== visibility) return false;
    if (type && p.propertyType !== type) return false;
    if (purpose && p.purpose !== purpose) return false;
    if (status && p.status !== status) return false;

    const amount = Number(p.price?.amount || 0);
    if (min !== null && !Number.isNaN(min) && amount < min) return false;
    if (max !== null && !Number.isNaN(max) && amount > max) return false;

    if (q) {
      const haystack = [
        p.title,
        p.location?.city,
        p.location?.locality,
        p.location?.displayAddress,
        p.location?.state,
        p.propertyType,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  return filtered.sort((a, b) => {
    if (sort === 'price_asc') {
      return Number(a.price?.amount || 0) - Number(b.price?.amount || 0);
    }
    if (sort === 'price_desc') {
      return Number(b.price?.amount || 0) - Number(a.price?.amount || 0);
    }
    const dateA = toDate(a.createdAt)?.getTime() || 0;
    const dateB = toDate(b.createdAt)?.getTime() || 0;
    return dateB - dateA;
  });
}
