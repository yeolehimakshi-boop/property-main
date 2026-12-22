import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  FilePenLine,
  MessageSquareText,
  Clock,
  CheckCircle2,
  Plus,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useAdminProperties } from '../../hooks/useProperties';
import { useInquiries } from '../../hooks/useInquiries';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatRelativeTime } from '../../utils/formatDate';
import {
  getCoverImage,
  getPropertyStatusMeta,
} from '../../features/properties/propertyUtils';
import { InquiryStatusBadge } from '../../components/inquiry/InquiryStatusBadge';
import { Loader } from '../../components/common/Loader';
import { ErrorState } from '../../components/common/ErrorState';
import { Button } from '../../components/common/Button';
import { cn } from '../../utils/validators';

export function DashboardPage() {
  useDocumentTitle('Admin Dashboard');
  const {
    properties,
    loading: propLoading,
    error: propError,
    reload: reloadProps,
  } = useAdminProperties();
  const {
    inquiries,
    loading: inqLoading,
    error: inqError,
    reload: reloadInqs,
  } = useInquiries();

  const metrics = useMemo(() => {
    const published = properties.filter((p) => p.visibility === 'published').length;
    const drafts = properties.filter((p) => p.visibility === 'draft').length;
    const closedProps = properties.filter((p) =>
      ['sold', 'rented', 'archived'].includes(p.status),
    ).length;
    const newInqs = inquiries.filter((i) => i.status === 'new').length;
    const inProgress = inquiries.filter((i) =>
      ['contacted', 'follow_up'].includes(i.status),
    ).length;

    return { published, drafts, closedProps, newInqs, inProgress };
  }, [properties, inquiries]);

  const statusChartData = useMemo(() => {
    const counts = {
      Available: properties.filter((p) => p.status === 'available').length,
      'Under Offer': properties.filter((p) => p.status === 'under_offer').length,
      Sold: properties.filter((p) => p.status === 'sold').length,
      Rented: properties.filter((p) => p.status === 'rented').length,
      Archived: properties.filter((p) => p.status === 'archived').length,
    };
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [properties]);

  const inquiryChartData = useMemo(() => {
    const counts = {
      New: inquiries.filter((i) => i.status === 'new').length,
      Contacted: inquiries.filter((i) => i.status === 'contacted').length,
      'Follow Up': inquiries.filter((i) => i.status === 'follow_up').length,
      Closed: inquiries.filter((i) => i.status === 'closed').length,
    };
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [inquiries]);

  if (propLoading || inqLoading) {
    return <Loader label="Loading dashboard metrics..." />;
  }

  if (propError || inqError) {
    return (
      <ErrorState
        description={propError || inqError}
        onRetry={() => {
          reloadProps();
          reloadInqs();
        }}
      />
    );
  }

  const statCards = [
    {
      label: 'Published Properties',
      value: metrics.published,
      icon: Building2,
      tone: 'bg-[#EAF1EE] text-[#173F35]',
    },
    {
      label: 'Draft Listings',
      value: metrics.drafts,
      icon: FilePenLine,
      tone: 'bg-[#FDF4E4] text-[#9A6516]',
    },
    {
      label: 'Sold / Rented / Archived',
      value: metrics.closedProps,
      icon: CheckCircle2,
      tone: 'bg-[#F0F2F1] text-[#45504B]',
    },
    {
      label: 'New Inquiries',
      value: metrics.newInqs,
      icon: MessageSquareText,
      tone: 'bg-[#E9F6F0] text-[#1C6B4B]',
    },
    {
      label: 'In-Progress Inquiries',
      value: metrics.inProgress,
      icon: Clock,
      tone: 'bg-[#F7F1E5] text-[#8A6A2F]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header action strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#68736E]">
            Live summary computed directly from your listings and inquiry records.
          </p>
        </div>
        <Link to="/admin/properties/new">
          <Button>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Property
          </Button>
        </Link>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', card.tone)}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-4 font-display text-3xl font-bold text-[#18221F]">{card.value}</p>
              <p className="mt-1 text-xs font-medium text-[#68736E]">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Analytics charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <h2 className="text-base font-semibold text-[#18221F]">Properties by Status</h2>
          <div className="mt-5 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#68736E' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#68736E' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: '#F3F5F3' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E9E6',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#173F35" radius={[6, 6, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h2 className="text-base font-semibold text-[#18221F]">Inquiries Pipeline</h2>
          <div className="mt-5 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inquiryChartData} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#68736E' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#68736E' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: '#F3F5F3' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E9E6',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#C7A66A" radius={[6, 6, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#E5E9E6] px-6 py-4">
            <h2 className="text-base font-semibold text-[#18221F]">Recently Added Properties</h2>
            <Link
              to="/admin/properties"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#173F35] hover:underline"
            >
              Manage all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-[#E5E9E6]">
            {properties.slice(0, 5).map((prop) => {
              const cover = getCoverImage(prop);
              const meta = getPropertyStatusMeta(prop.status);
              return (
                <li key={prop.id}>
                  <Link
                    to={`/admin/properties/${prop.id}/edit`}
                    className="flex items-center gap-3.5 px-6 py-3.5 transition-colors hover:bg-[#F7F8F6]"
                  >
                    <img
                      src={cover.url}
                      alt={cover.alt || prop.title}
                      className="h-12 w-16 shrink-0 rounded-lg object-cover bg-[#ECEFED]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#18221F]">{prop.title}</p>
                      <p className="text-xs text-[#68736E]">
                        {formatCurrency(prop.price?.amount, prop.price?.currency, prop.price?.unit)}{' '}
                        · {prop.visibility === 'published' ? 'Published' : 'Draft'}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                        meta.className,
                      )}
                    >
                      {meta.label}
                    </span>
                  </Link>
                </li>
              );
            })}
            {properties.length === 0 && (
              <li className="px-6 py-10 text-center text-sm text-[#68736E]">
                No properties created yet.
              </li>
            )}
          </ul>
        </section>

        <section className="card-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#E5E9E6] px-6 py-4">
            <h2 className="text-base font-semibold text-[#18221F]">Latest Inquiries</h2>
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#173F35] hover:underline"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-[#E5E9E6]">
            {inquiries.slice(0, 5).map((inq) => (
              <li key={inq.id}>
                <Link
                  to={`/admin/inquiries/${inq.id}`}
                  className="flex items-center justify-between gap-3 px-6 py-3.5 transition-colors hover:bg-[#F7F8F6]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#18221F]">
                      {inq.customer?.name}
                    </p>
                    <p className="truncate text-xs text-[#68736E]">
                      {inq.propertyTitleSnapshot || 'General Inquiry'} ·{' '}
                      {formatRelativeTime(inq.createdAt)}
                    </p>
                  </div>
                  <InquiryStatusBadge status={inq.status} />
                </Link>
              </li>
            ))}
            {inquiries.length === 0 && (
              <li className="px-6 py-10 text-center text-sm text-[#68736E]">
                No inquiries received yet.
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
