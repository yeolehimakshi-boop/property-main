import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  Clock,
  Send,
  Trash2,
  Building2,
  MessageSquareText,
} from 'lucide-react';
import { toast } from 'sonner';
import { useInquiryDetail } from '../../hooks/useInquiries';
import { useAuth } from '../../features/auth/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  addInquiryNote,
  deleteInquiry,
  updateInquiry,
} from '../../features/inquiries/inquiryService';
import { formatDateTime } from '../../utils/formatDate';
import { INQUIRY_PRIORITIES, INQUIRY_STATUSES } from '../../lib/constants';
import {
  InquiryPriorityBadge,
  InquiryStatusBadge,
} from '../../components/inquiry/InquiryStatusBadge';
import { Select } from '../../components/common/Select';
import { Input, Textarea } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export function InquiryDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { inquiry, setInquiry, loading, error } = useInquiryDetail(id);

  useDocumentTitle(
    inquiry?.customer?.name ? `Inquiry: ${inquiry.customer.name}` : 'Inquiry Details',
  );

  const [status, setStatus] = useState('new');
  const [priority, setPriority] = useState('normal');
  const [assignedTo, setAssignedTo] = useState('');
  const [savingMeta, setSavingMeta] = useState(false);

  const [noteText, setNoteText] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (inquiry) {
      setStatus(inquiry.status || 'new');
      setPriority(inquiry.priority || 'normal');
      setAssignedTo(inquiry.assignedTo || '');
    }
  }, [inquiry]);

  async function handleSaveMeta(e) {
    e.preventDefault();
    setSavingMeta(true);
    try {
      const patch = {
        status,
        priority,
        assignedTo: assignedTo.trim() || null,
        ...(status === 'contacted' && !inquiry.lastContactedAt
          ? { lastContactedAt: new Date().toISOString() }
          : {}),
      };
      const updated = await updateInquiry(id, patch);
      setInquiry(updated);
      toast.success('Inquiry updated.');
    } catch (err) {
      toast.error(err?.message || 'Unable to update inquiry.');
    } finally {
      setSavingMeta(false);
    }
  }

  async function handleMarkContactedNow() {
    setSavingMeta(true);
    try {
      const updated = await updateInquiry(id, {
        status: 'contacted',
        lastContactedAt: new Date().toISOString(),
      });
      setInquiry(updated);
      setStatus('contacted');
      toast.success('Marked as contacted.');
    } catch (err) {
      toast.error(err?.message || 'Unable to update status.');
    } finally {
      setSavingMeta(false);
    }
  }

  async function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    setAddingNote(true);
    try {
      const updated = await addInquiryNote(id, noteText, user?.displayName || 'Admin');
      setInquiry(updated);
      setNoteText('');
      toast.success('Internal note added.');
    } catch (err) {
      toast.error(err?.message || 'Unable to add note.');
    } finally {
      setAddingNote(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteInquiry(id);
      toast.success('Inquiry deleted.');
      navigate('/admin/inquiries', { replace: true });
    } catch (err) {
      toast.error(err?.message || 'Unable to delete inquiry.');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <Loader label="Loading inquiry details..." />;

  if (error || !inquiry) {
    return (
      <EmptyState
        icon={MessageSquareText}
        title="Inquiry not found"
        description="This inquiry may have been deleted."
        action={
          <Link to="/admin/inquiries">
            <Button>Back to Inquiries</Button>
          </Link>
        }
      />
    );
  }

  const notes = Array.isArray(inquiry.internalNotes) ? inquiry.internalNotes : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/admin/inquiries"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4D5853] hover:text-[#173F35]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Inquiries
        </Link>

        <Button
          variant="dangerOutline"
          size="sm"
          onClick={() => setConfirmDelete(true)}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete Inquiry
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: message & internal notes */}
        <div className="space-y-6 lg:col-span-8">
          <section className="card-surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#18221F]">{inquiry.customer?.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#68736E]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Submitted {formatDateTime(inquiry.createdAt)} · Source:{' '}
                  {inquiry.source === 'property_detail' ? 'Property Page' : 'Contact Page'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <InquiryStatusBadge status={inquiry.status} />
                <InquiryPriorityBadge priority={inquiry.priority} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-y border-[#E5E9E6] py-4">
              <a
                href={`tel:${inquiry.customer?.phone}`}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E5E9E6] bg-[#F7F8F6] px-3.5 text-sm font-medium text-[#18221F] hover:bg-[#EAF1EE]"
              >
                <Phone className="h-4 w-4 text-[#173F35]" aria-hidden="true" />
                {inquiry.customer?.phone}
              </a>
              <a
                href={`mailto:${inquiry.customer?.email}`}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E5E9E6] bg-[#F7F8F6] px-3.5 text-sm font-medium text-[#18221F] hover:bg-[#EAF1EE]"
              >
                <Mail className="h-4 w-4 text-[#173F35]" aria-hidden="true" />
                {inquiry.customer?.email}
              </a>
              <span className="inline-flex h-9 items-center rounded-lg bg-[#F7F1E5] px-3 text-xs font-medium text-[#8A6A2F] capitalize">
                Prefers: {inquiry.preferredContactMethod || 'phone'}
              </span>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#68736E]">
                Customer Message
              </h3>
              <p className="mt-2 whitespace-pre-line rounded-xl bg-[#F7F8F6] p-4 text-sm leading-relaxed text-[#2F3A35]">
                {inquiry.message}
              </p>
            </div>

            {inquiry.propertyTitleSnapshot && (
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#DCE5E0] bg-[#EAF1EE]/50 px-4 py-3">
                <div className="flex items-center gap-2.5 text-sm text-[#173F35]">
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-medium">{inquiry.propertyTitleSnapshot}</span>
                </div>
                {inquiry.propertyId && (
                  <Link
                    to={`/properties/${inquiry.propertyId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[#173F35] hover:underline shrink-0"
                  >
                    View listing →
                  </Link>
                )}
              </div>
            )}
          </section>

          {/* Internal Notes */}
          <section className="card-surface p-6">
            <h3 className="text-base font-semibold text-[#18221F]">Internal Notes</h3>
            <p className="mt-0.5 text-xs text-[#68736E]">
              Private team notes—never visible to customers.
            </p>

            <form onSubmit={handleAddNote} className="mt-4 space-y-3">
              <Textarea
                rows={3}
                placeholder="Log a call summary, follow-up reminder, or feedback..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <Button type="submit" size="sm" loading={addingNote} disabled={!noteText.trim()}>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Add Note
              </Button>
            </form>

            <ul className="mt-6 space-y-3 border-t border-[#E5E9E6] pt-5">
              {notes.length === 0 ? (
                <li className="text-sm text-[#68736E]">No internal notes recorded yet.</li>
              ) : (
                [...notes].reverse().map((note) => (
                  <li
                    key={note.id}
                    className="rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] p-4"
                  >
                    <p className="whitespace-pre-line text-sm text-[#2F3A35]">{note.text}</p>
                    <p className="mt-2 text-[11px] font-medium text-[#68736E]">
                      {note.author || 'Admin'} · {formatDateTime(note.createdAt)}
                    </p>
                  </li>
                ))
              )}
            </ul>
          </section>
        </div>

        {/* Right: processing controls */}
        <aside className="space-y-6 lg:col-span-4">
          <form onSubmit={handleSaveMeta} className="card-surface space-y-4 p-6">
            <h3 className="text-base font-semibold text-[#18221F]">Manage Inquiry</h3>

            <Select
              label="Status"
              options={INQUIRY_STATUSES}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />

            <Select
              label="Priority"
              options={INQUIRY_PRIORITIES}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            />

            <Input
              label="Assigned Team Member"
              placeholder="e.g., Advisory Desk"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            />

            {inquiry.lastContactedAt && (
              <p className="rounded-lg bg-[#F7F8F6] px-3 py-2 text-xs text-[#55615C]">
                Last contacted: <strong className="text-[#18221F]">{formatDateTime(inquiry.lastContactedAt)}</strong>
              </p>
            )}

            <Button type="submit" className="w-full" loading={savingMeta}>
              Save Changes
            </Button>

            {inquiry.status !== 'contacted' && (
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                disabled={savingMeta}
                onClick={handleMarkContactedNow}
              >
                Mark Contacted Now
              </Button>
            )}
          </form>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        title="Delete this inquiry?"
        description="This will permanently remove the customer inquiry and all attached internal notes."
        confirmLabel="Delete Inquiry"
        loading={deleting}
      />
    </div>
  );
}
