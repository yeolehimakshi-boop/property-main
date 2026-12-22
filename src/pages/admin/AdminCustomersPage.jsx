import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Phone, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { useInquiries } from '../../hooks/useInquiries';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { deriveCustomersFromInquiries } from '../../features/customers/customerService';
import { formatDate } from '../../utils/formatDate';
import { InquiryStatusBadge } from '../../components/inquiry/InquiryStatusBadge';
import { Input } from '../../components/common/Input';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';

export function AdminCustomersPage() {
  useDocumentTitle('Customers');
  const { inquiries, loading, error, reload } = useInquiries();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const customers = useMemo(() => {
    const derived = deriveCustomersFromInquiries(inquiries);
    const q = search.trim().toLowerCase();
    if (!q) return derived;
    return derived.filter((c) =>
      [c.name, c.email, c.phone].filter(Boolean).join(' ').toLowerCase().includes(q),
    );
  }, [inquiries, search]);

  if (loading) return <Loader label="Loading customer directory..." />;
  if (error) return <ErrorState description={error} onRetry={reload} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#68736E]">
          {customers.length} unique customer{customers.length === 1 ? '' : 's'} derived from inquiry submissions (grouped by normalized email).
        </p>
      </div>

      <div className="card-surface p-4 max-w-md">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A948F]"
            aria-hidden="true"
          />
          <Input
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {customers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No customer records found"
          description="Customers appear here automatically whenever visitors submit inquiries."
        />
      ) : (
        <div className="space-y-3">
          {customers.map((customer) => {
            const isOpen = expandedId === customer.id;
            return (
              <div key={customer.id} className="card-surface overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold text-[#18221F]">{customer.name}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#68736E]">
                      <a
                        href={`mailto:${customer.email}`}
                        className="inline-flex items-center gap-1 hover:text-[#173F35]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {customer.email}
                      </a>
                      <a
                        href={`tel:${customer.phone}`}
                        className="inline-flex items-center gap-1 hover:text-[#173F35]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {customer.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-[#EAF1EE] px-2.5 py-0.5 text-xs font-semibold text-[#173F35]">
                        {customer.inquiryCount} inquir{customer.inquiryCount === 1 ? 'y' : 'ies'}
                      </span>
                      <p className="mt-1 text-[11px] text-[#68736E]">
                        Last: {formatDate(customer.lastInquiryAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : customer.id)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? 'Collapse inquiries' : 'Expand inquiries'}
                      className="rounded-lg border border-[#E5E9E6] p-2 text-[#4D5853] hover:bg-[#F3F5F3] cursor-pointer"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-[#E5E9E6] bg-[#FAFBF9] px-5 py-3">
                    <ul className="divide-y divide-[#E5E9E6]">
                      {customer.inquiries.map((inq) => (
                        <li
                          key={inq.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#18221F]">
                              {inq.propertyTitleSnapshot || 'General Inquiry'}
                            </p>
                            <p className="mt-0.5 text-xs text-[#68736E]">
                              {formatDate(inq.createdAt)} — {inq.message?.slice(0, 90)}
                              {inq.message?.length > 90 ? '…' : ''}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <InquiryStatusBadge status={inq.status} />
                            <Link
                              to={`/admin/inquiries/${inq.id}`}
                              className="text-xs font-semibold text-[#173F35] hover:underline"
                            >
                              View →
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
