import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../features/auth/useAuth';
import { usePropertyDetail } from '../../hooks/useProperties';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { updateProperty } from '../../features/properties/propertyService';
import { PropertyForm } from '../../components/admin/PropertyForm';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';

export function EditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { property, loading, error } = usePropertyDetail(id, { allowDraft: true });

  useDocumentTitle(property?.title ? `Edit: ${property.title}` : 'Edit Property');

  async function handleSave(payload) {
    await updateProperty(id, payload, user?.uid || 'admin');
    toast.success(
      payload.visibility === 'published'
        ? 'Property updated and published.'
        : 'Property updated and saved as draft.',
    );
    navigate('/admin/properties');
  }

  if (loading) return <Loader label="Loading property record..." />;

  if (error || !property) {
    return (
      <EmptyState
        icon={Building2}
        title="Property record not found"
        description="This listing may have been deleted."
        action={
          <Link to="/admin/properties">
            <Button>Back to Properties</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/admin/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4D5853] hover:text-[#173F35]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Properties
        </Link>
        {property.visibility === 'published' && property.status !== 'archived' && (
          <Link
            to={`/properties/${property.id}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#173F35] hover:underline"
          >
            View Live Listing →
          </Link>
        )}
      </div>

      <PropertyForm
        mode="edit"
        propertyId={property.id}
        initialValues={property}
        onSave={handleSave}
        onCancel={() => navigate('/admin/properties')}
      />
    </div>
  );
}
