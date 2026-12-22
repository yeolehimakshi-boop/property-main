import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePublicProperties } from '../../hooks/useProperties';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { filterAndSortProperties } from '../../features/properties/propertyUtils';
import { PropertyFilters } from '../../components/property/PropertyFilters';
import { PropertyGrid } from '../../components/property/PropertyGrid';
import { Button } from '../../components/common/Button';

const PAGE_SIZE = 9;

export function PropertiesPage() {
  useDocumentTitle('Properties');
  const [searchParams, setSearchParams] = useSearchParams();
  const { properties, loading, error, reload } = usePublicProperties();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filters = useMemo(
    () => ({
      search: searchParams.get('search') || '',
      type: searchParams.get('type') || '',
      purpose: searchParams.get('purpose') || '',
      status: searchParams.get('status') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      sort: searchParams.get('sort') || 'newest',
    }),
    [searchParams],
  );

  function updateFilters(patch) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, val]) => {
      if (val === '' || val === null || val === undefined) {
        next.delete(key);
      } else {
        next.set(key, String(val));
      }
    });
    setSearchParams(next, { replace: true });
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
    setVisibleCount(PAGE_SIZE);
  }

  const filtered = useMemo(
    () => filterAndSortProperties(properties, filters),
    [properties, filters],
  );

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
            Property Catalogue
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
            Explore curated listings
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#68736E] sm:text-base">
            Filter by location, type, listing purpose, budget, or status. Shareable URLs keep your search intact.
          </p>
        </div>

        <div className="mt-8">
          <PropertyFilters
            filters={filters}
            onChange={updateFilters}
            onClear={clearFilters}
            totalCount={filtered.length}
          />
        </div>

        <div className="mt-8">
          <PropertyGrid
            properties={displayed}
            loading={loading}
            error={error}
            onRetry={reload}
            emptyAction={
              <Button variant="secondary" onClick={clearFilters}>
                Clear all filters
              </Button>
            }
          />
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Load More Properties ({filtered.length - visibleCount} remaining)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
