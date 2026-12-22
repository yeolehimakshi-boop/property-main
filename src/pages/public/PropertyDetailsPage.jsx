import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Share2,
  Check,
  Building2,
} from 'lucide-react';
import { toast } from 'sonner';
import { usePropertyDetail, usePublicProperties } from '../../hooks/useProperties';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  getLocationLabel,
  getPropertyStatusMeta,
  getPropertyTypeLabel,
} from '../../features/properties/propertyUtils';
import { formatCurrency, formatExactCurrency } from '../../utils/formatCurrency';
import { PropertyGallery } from '../../components/property/PropertyGallery';
import { PropertyFacts } from '../../components/property/PropertyFacts';
import { PropertyCard } from '../../components/property/PropertyCard';
import { InquiryForm } from '../../components/inquiry/InquiryForm';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { cn } from '../../utils/validators';

export function PropertyDetailsPage() {
  const { propertyId } = useParams();
  const { property, loading, error } = usePropertyDetail(propertyId);
  const { properties: allPublic } = usePublicProperties();

  useDocumentTitle(property?.title || 'Property Details');

  const related = useMemo(() => {
    if (!property) return [];
    return allPublic
      .filter((p) => p.id !== property.id)
      .sort((a, b) => {
        const sameTypeA = a.propertyType === property.propertyType ? 1 : 0;
        const sameTypeB = b.propertyType === property.propertyType ? 1 : 0;
        return sameTypeB - sameTypeA;
      })
      .slice(0, 3);
  }, [allPublic, property]);

  async function handleShare() {
    const shareUrl = window.location.href;
    const shareData = {
      title: property?.title || 'EstatePro Listing',
      text: `${property?.title} — ${getLocationLabel(property)}`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Property link copied to clipboard.');
    } catch {
      toast.error('Could not copy link automatically. Please copy the browser URL.');
    }
  }

  if (loading) {
    return <Loader label="Loading property details..." />;
  }

  if (error || !property) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={Building2}
          title="Property not found"
          description="This listing may have been archived, unpublished, or the URL may be incorrect."
          action={
            <Link to="/properties">
              <Button>Back to Properties</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const statusMeta = getPropertyStatusMeta(property.status);
  const locationLabel = getLocationLabel(property);
  const typeLabel = getPropertyTypeLabel(property.propertyType);

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        {/* Top bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4D5853] transition-colors hover:text-[#173F35]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Properties
          </Link>

          <Button variant="secondary" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share Property
          </Button>
        </div>

        {/* Main layout */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <PropertyGallery images={property.images} title={property.title} />

            {/* Header block */}
            <div className="card-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#122620] px-3 py-1 text-xs font-medium text-white">
                  {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
                </span>
                <span className="rounded-full border border-[#E5E9E6] bg-[#F7F8F6] px-3 py-1 text-xs font-medium text-[#4D5853]">
                  {typeLabel}
                </span>
                <span
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium',
                    statusMeta.className,
                  )}
                >
                  {statusMeta.label}
                </span>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-2xl font-bold text-[#18221F] sm:text-3xl">
                    {property.title}
                  </h1>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-[#68736E]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#173F35]" aria-hidden="true" />
                    <span>{locationLabel}</span>
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="font-display text-2xl font-bold text-[#173F35] sm:text-3xl">
                    {formatCurrency(
                      property.price?.amount,
                      property.price?.currency,
                      property.price?.unit,
                    )}
                  </p>
                  {property.price?.unit === 'total' && property.price?.amount > 0 && (
                    <p className="mt-0.5 text-xs text-[#68736E]">
                      {formatExactCurrency(property.price.amount, property.price.currency)}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5E9E6] pt-6">
                <h2 className="text-base font-semibold text-[#18221F]">Property Highlights</h2>
                <div className="mt-4">
                  <PropertyFacts property={property} />
                </div>
              </div>

              <div className="mt-8 border-t border-[#E5E9E6] pt-6">
                <h2 className="text-base font-semibold text-[#18221F]">Overview</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#4B5651] sm:text-[15px]">
                  {property.description}
                </p>
              </div>

              {Array.isArray(property.amenities) && property.amenities.length > 0 && (
                <div className="mt-8 border-t border-[#E5E9E6] pt-6">
                  <h2 className="text-base font-semibold text-[#18221F]">
                    Amenities &amp; Features
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {property.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-[#3E4944]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF1EE] text-[#173F35]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Sticky inquiry sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <InquiryForm
                propertyId={property.id}
                propertyTitle={property.title}
                source="property_detail"
                heading="Inquire About This Property"
                subtitle="Request floor plans, pricing breakdowns, or schedule a private walkthrough."
              />
            </div>
          </aside>
        </div>

        {/* Related properties */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#E5E9E6] pt-14">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#18221F]">Similar Properties</h2>
              <Link
                to="/properties"
                className="text-sm font-semibold text-[#173F35] hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
