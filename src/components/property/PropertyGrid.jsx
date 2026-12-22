import { PropertyCard } from './PropertyCard';
import { PropertyCardSkeleton } from '../common/Loader';
import { EmptyState } from '../common/EmptyState';
import { ErrorState } from '../common/ErrorState';

export function PropertyGrid({
  properties = [],
  loading = false,
  error = null,
  onRetry,
  emptyTitle = 'No properties found',
  emptyDescription = 'Try adjusting your search keywords or clearing active filters.',
  emptyAction,
  skeletonCount = 6,
  columnsClass = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}) {
  if (loading) {
    return (
      <div className={`grid gap-6 ${columnsClass}`}>
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <PropertyCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorState description={error} onRetry={onRetry} />;
  }

  if (!properties || properties.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <div className={`grid gap-6 ${columnsClass}`}>
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
