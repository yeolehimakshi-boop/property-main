import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Phone, ArrowRight, MessageSquareText } from 'lucide-react';
import { useInquiries } from '../../hooks/useInquiries';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { filterInquiries } from '../../features/inquiries/inquiryUtils';
import { formatDate } from '../../utils/formatDate';
import { INQUIRY_STATUSES, INQUIRY_PRIORITIES } from '../../lib/constants';
import {
  InquiryStatusBadge,
  InquiryPriorityBadge,
} from '../../components/inquiry/InquiryStatusBadge';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';

export function AdminInquiriesPage() {
  useDocumentTitle('Manage Inquiries');
  const { inquiries, loading, error, reload } = useInquiries();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');

  const filtered = useMemo(
    () => filterInquiries(inquiries, { search, status, priority }),
    [inquiries, search, status, priority],
  );

  if (loading) return <Loader label="Loading inquiries..." />;
  if (error) return <ErrorState description={error} onRetry={reload} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#68736E]">
          Showing {filtered.length} of {inquiries.length} customer inquir{inquiries.length === 1 ? 'y' : 'ies'}.
        </p>
      </div>

      <div className="card-surface grid gap-3 p-4 sm:grid-cols-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A948F]"
            aria-hidden="true"
          />
          <Input
            placeholder="Search customer, email, phone, or property..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          placeholder="All Statuses"
          options={INQUIRY_STATUSES}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <Select
          placeholder="All Priorities"
          options={INQUIRY_PRIORITIES}
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MessageSquareText}
          title="No inquiries match your filters"
          description="New submissions from property detail pages and the contact form appear here automatically."
        />
      ) : (
        <div className="card-surface overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#E5E9E6] bg-[#F7F8F6] text-xs font-semibold uppercase tracking-wider text-[#68736E]">
                <tr>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Property</th>
                  <th className="px-4 py-3.5">Submitted</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9E6]">
                {filtered.map((inq) => (
                  <tr key={inq.id} className="hover:bg-[#FAFBF9] transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#18221F]">{inq.customer?.name}</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#68736E]">
                        <a
                          href={`mailto:${inq.customer?.email}`}
                          className="inline-flex items-center gap-1 hover:text-[#173F35]"
                        >
                          <Mail className="h-3 w-3" aria-hidden="true" />
                          {inq.customer?.email}
                        </a>
                        <a
                          href={`tel:${inq.customer?.phone}`}
                          className="inline-flex items-center gap-1 hover:text-[#173F35]"
                        >
                          <Phone className="h-3 w-3" aria-hidden="true" />
                          {inq.customer?.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="max-w-[210px] truncate text-sm text-[#3F4A45]">
                        {inq.propertyTitleSnapshot || 'General Inquiry'}
                      </p>
                      {inq.assignedTo && (
                        <p className="text-[11px] text-[#68736E]">Assigned: {inq.assignedTo}</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-xs text-[#55615C] whitespace-nowrap">
                      {formatDate(inq.createdAt)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <InquiryStatusBadge status={inq.status} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <InquiryPriorityBadge priority={inq.priority} />
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <Link
                        to={`/admin/inquiries/${inq.id}`}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#173F35] hover:bg-[#EAF1EE]"
                      >
                        Open
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
