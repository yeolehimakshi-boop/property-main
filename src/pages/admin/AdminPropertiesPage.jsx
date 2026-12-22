import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Star,
  Pencil,
  Archive,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAdminProperties } from '../../hooks/useProperties';
import { useAuth } from '../../features/auth/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  archiveProperty,
  deleteProperty,
  togglePropertyFeatured,
} from '../../features/properties/propertyService';
import {
  filterAndSortProperties,
  getCoverImage,
  getLocationLabel,
  getPropertyStatusMeta,
  getPropertyTypeLabel,
} from '../../features/properties/propertyUtils';
import { formatCurrency } from '../../utils/formatCurrency';
import { PROPERTY_STATUSES, PROPERTY_TYPES, PROPERTY_VISIBILITIES } from '../../lib/constants';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { cn } from '../../utils/validators';

export function AdminPropertiesPage() {
  useDocumentTitle('Manage Properties');
  const { user } = useAuth();
  const { properties, loading, error, reload } = useAdminProperties();

  const [search, setSearch] = useState('');
  const [visibility, setVisibility] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [archiveTarget, setArchiveTarget] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const filtered = useMemo(
    () =>
      filterAndSortProperties(properties, {
        search,
        visibility,
        status,
        type,
        sort: 'newest',
      }),
    [properties, search, visibility, status, type],
  );

  async function handleToggleFeatured(prop) {
    setBusyId(prop.id);
    try {
      await togglePropertyFeatured(prop.id, !prop.featured, user?.uid);
      toast.success(!prop.featured ? 'Marked as featured.' : 'Removed from featured.');
      reload();
    } catch (err) {
      toast.error(err?.message || 'Unable to update featured status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmArchive() {
    if (!archiveTarget) return;
    setBusyId(archiveTarget.id);
    try {
      await archiveProperty(archiveTarget.id, user?.uid);
      toast.success('Property archived and hidden from public catalogue.');
      setArchiveTarget(null);
      reload();
    } catch (err) {
      toast.error(err?.message || 'Unable to archive property.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    try {
      await deleteProperty(deleteTarget.id);
      toast.success('Property deleted permanently.');
      setDeleteTarget(null);
      reload();
    } catch (err) {
      toast.error(err?.message || 'Unable to delete property.');
    } finally {
      setBusyId(null);
    }
  }

  if (loading) return <Loader label="Loading listings..." />;
  if (error) return <ErrorState description={error} onRetry={reload} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#68736E]">
          Showing {filtered.length} of {properties.length} property listing{properties.length === 1 ? '' : 's'}.
        </p>
        <Link to="/admin/properties/new">
          <Button>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Property
          </Button>
        </Link>
      </div>

      {/* Filter bar */}
      <div className="card-surface grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A948F]"
            aria-hidden="true"
          />
          <Input
            placeholder="Search title or locality..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          placeholder="All Visibility"
          options={PROPERTY_VISIBILITIES}
          value={visibility}
          onChange={(e) => setVisibility(e.target.value)}
        />
        <Select
          placeholder="All Statuses"
          options={PROPERTY_STATUSES}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <Select
          placeholder="All Types"
          options={PROPERTY_TYPES}
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching listings"
          description="Try clearing filters or create your first property listing."
          action={
            <Link to="/admin/properties/new">
              <Button>Add Property</Button>
            </Link>
          }
        />
      ) : (
        <div className="card-surface overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#E5E9E6] bg-[#F7F8F6] text-xs font-semibold uppercase tracking-wider text-[#68736E]">
                <tr>
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Visibility</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-center">Featured</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9E6]">
                {filtered.map((prop) => {
                  const cover = getCoverImage(prop);
                  const statusMeta = getPropertyStatusMeta(prop.status);
                  return (
                    <tr key={prop.id} className="hover:bg-[#FAFBF9] transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={cover.url}
                            alt={cover.alt || prop.title}
                            className="h-12 w-16 shrink-0 rounded-lg object-cover bg-[#ECEFED]"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#18221F] max-w-[260px]">
                              {prop.title}
                            </p>
                            <p className="truncate text-xs text-[#68736E]">
                              {getPropertyTypeLabel(prop.propertyType)} · {getLocationLabel(prop)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-medium text-[#18221F] whitespace-nowrap">
                        {formatCurrency(prop.price?.amount, prop.price?.currency, prop.price?.unit)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={cn(
                            'inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium',
                            prop.visibility === 'published'
                              ? 'border-[#C6E8D8] bg-[#E9F6F0] text-[#1C6B4B]'
                              : 'border-[#E5E9E6] bg-[#F3F5F3] text-[#55615C]',
                          )}
                        >
                          {prop.visibility === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={cn(
                            'inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium',
                            statusMeta.className,
                          )}
                        >
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <button
                          type="button"
                          disabled={busyId === prop.id}
                          onClick={() => handleToggleFeatured(prop)}
                          aria-label={prop.featured ? 'Unfeature property' : 'Feature property'}
                          className={cn(
                            'inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer',
                            prop.featured
                              ? 'bg-[#F7F1E5] text-[#B38B3A]'
                              : 'text-[#9AA39E] hover:bg-[#F3F5F3] hover:text-[#68736E]',
                          )}
                        >
                          <Star
                            className={cn('h-4 w-4', prop.featured && 'fill-current')}
                            aria-hidden="true"
                          />
                        </button>
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {prop.visibility === 'published' && prop.status !== 'archived' && (
                            <Link
                              to={`/properties/${prop.id}`}
                              target="_blank"
                              rel="noreferrer"
                              title="View on public site"
                              className="rounded-lg p-2 text-[#68736E] hover:bg-[#F1F4F2] hover:text-[#173F35]"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          )}
                          <Link
                            to={`/admin/properties/${prop.id}/edit`}
                            title="Edit property"
                            className="rounded-lg p-2 text-[#68736E] hover:bg-[#F1F4F2] hover:text-[#173F35]"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          {prop.status !== 'archived' && (
                            <button
                              type="button"
                              onClick={() => setArchiveTarget(prop)}
                              title="Archive property"
                              className="rounded-lg p-2 text-[#68736E] hover:bg-[#FDF4E4] hover:text-[#9A6516] cursor-pointer"
                            >
                              <Archive className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(prop)}
                            title="Delete property"
                            className="rounded-lg p-2 text-[#68736E] hover:bg-[#FCECEC] hover:text-[#C24141] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        onClose={() => setArchiveTarget(null)}
        onConfirm={handleConfirmArchive}
        title="Archive this property?"
        description={`"${archiveTarget?.title}" will be moved to draft/archived status and removed from the public catalogue without losing its history.`}
        confirmLabel="Archive"
        variant="accent"
        loading={busyId === archiveTarget?.id}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete property permanently?"
        description={`This will permanently remove "${deleteTarget?.title}". Consider archiving instead if you want to retain listing history.`}
        confirmLabel="Delete Permanently"
        variant="danger"
        loading={busyId === deleteTarget?.id}
      />
    </div>
  );
}
