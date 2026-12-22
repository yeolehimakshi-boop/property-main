import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../features/auth/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { createProperty } from '../../features/properties/propertyService';
import { PropertyForm } from '../../components/admin/PropertyForm';

export function AddPropertyPage() {
  useDocumentTitle('Add Property');
  const navigate = useNavigate();
  const { user } = useAuth();

  async function handleSave(payload) {
    await createProperty(payload, user?.uid || 'admin');
    toast.success(
      payload.visibility === 'published'
        ? 'Property published to the public catalogue.'
        : 'Property saved as draft.',
    );
    navigate('/admin/properties');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/admin/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4D5853] hover:text-[#173F35]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Properties
        </Link>
      </div>

      <PropertyForm
        mode="create"
        propertyId="new"
        onSave={handleSave}
        onCancel={() => navigate('/admin/properties')}
      />
    </div>
  );
}
