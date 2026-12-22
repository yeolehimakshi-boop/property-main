import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  PROPERTY_TYPES,
  PROPERTY_PURPOSES,
  PUBLIC_ELIGIBLE_STATUSES,
  PROPERTY_STATUSES,
  SORT_OPTIONS,
} from '../../lib/constants';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

const PUBLIC_STATUS_OPTIONS = PROPERTY_STATUSES.filter((s) =>
  PUBLIC_ELIGIBLE_STATUSES.includes(s.value),
);

export function PropertyFilters({ filters, onChange, onClear, totalCount }) {
  const activeFilterCount = [
    filters.search,
    filters.type,
    filters.purpose,
    filters.status,
    filters.minPrice,
    filters.maxPrice,
  ].filter(Boolean).length;

  return (
    <section
      aria-label="Filter properties"
      className="card-surface p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#18221F]">
          <SlidersHorizontal className="h-4 w-4 text-[#173F35]" aria-hidden="true" />
          <span>Search &amp; Filter</span>
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#EAF1EE] px-2 py-0.5 text-xs font-medium text-[#173F35]">
              {activeFilterCount} active
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-[#68736E]">
            {totalCount} listing{totalCount === 1 ? '' : 's'}
          </span>
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onClear} className="h-8 px-2.5 text-xs">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A948F]"
              aria-hidden="true"
            />
            <Input
              aria-label="Search by title or location"
              placeholder="Search title, locality, or city..."
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>

        <Select
          aria-label="Listing purpose"
          placeholder="Sale or Rent"
          options={PROPERTY_PURPOSES}
          value={filters.purpose}
          onChange={(e) => onChange({ purpose: e.target.value })}
        />

        <Select
          aria-label="Property type"
          placeholder="All Types"
          options={PROPERTY_TYPES}
          value={filters.type}
          onChange={(e) => onChange({ type: e.target.value })}
        />

        <Select
          aria-label="Property status"
          placeholder="Any Status"
          options={PUBLIC_STATUS_OPTIONS}
          value={filters.status}
          onChange={(e) => onChange({ status: e.target.value })}
        />

        <Select
          aria-label="Sort properties"
          options={SORT_OPTIONS}
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        />
      </div>

      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
        <Input
          type="number"
          min="0"
          aria-label="Minimum price"
          placeholder="Min price (₹)"
          value={filters.minPrice}
          onChange={(e) => onChange({ minPrice: e.target.value })}
          className="lg:col-span-2"
        />
        <Input
          type="number"
          min="0"
          aria-label="Maximum price"
          placeholder="Max price (₹)"
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: e.target.value })}
          className="lg:col-span-2"
        />
        <div className="flex items-center gap-2 lg:col-span-2">
          <button
            type="button"
            onClick={() => onChange({ maxPrice: '15000000', purpose: 'sale' })}
            className="flex-1 h-11 rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] px-3 text-xs font-medium text-[#44504A] transition-colors hover:bg-[#EAF1EE] hover:text-[#173F35] cursor-pointer"
          >
            Under ₹1.5 Cr
          </button>
          <button
            type="button"
            onClick={() => onChange({ minPrice: '15000000', maxPrice: '', purpose: 'sale' })}
            className="flex-1 h-11 rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] px-3 text-xs font-medium text-[#44504A] transition-colors hover:bg-[#EAF1EE] hover:text-[#173F35] cursor-pointer"
          >
            ₹1.5 Cr+
          </button>
        </div>
      </div>
    </section>
  );
}
