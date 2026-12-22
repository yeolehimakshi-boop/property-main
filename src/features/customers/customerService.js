import { normalizeEmail } from '../../utils/validators';
import { toDate } from '../../utils/formatDate';
import { fetchAllInquiries } from '../inquiries/inquiryService';

/**
 * Derives a deduplicated customer directory from inquiry records.
 * Uses normalized email as the primary identity key (never assumes shared phones are the same person).
 */
export function deriveCustomersFromInquiries(inquiries = []) {
  const map = new Map();

  for (const inq of inquiries) {
    if (inq.status === 'spam') continue;
    const email = normalizeEmail(inq.customer?.email || '');
    const key = email || `name:${(inq.customer?.name || 'unknown').toLowerCase()}-${inq.id}`;
    const createdAt = toDate(inq.createdAt)?.toISOString() || null;

    if (!map.has(key)) {
      map.set(key, {
        id: key,
        name: inq.customer?.name || 'Unknown Customer',
        email: inq.customer?.email || '—',
        phone: inq.customer?.phone || '—',
        inquiryCount: 0,
        lastInquiryAt: createdAt,
        firstInquiryAt: createdAt,
        statuses: new Set(),
        inquiries: [],
      });
    }

    const entry = map.get(key);
    entry.inquiryCount += 1;
    entry.statuses.add(inq.status);
    entry.inquiries.push(inq);

    const existingLast = toDate(entry.lastInquiryAt)?.getTime() || 0;
    const current = toDate(createdAt)?.getTime() || 0;
    if (current > existingLast) {
      entry.lastInquiryAt = createdAt;
      if (inq.customer?.name) entry.name = inq.customer.name;
      if (inq.customer?.phone) entry.phone = inq.customer.phone;
    }
    const existingFirst = toDate(entry.firstInquiryAt)?.getTime() || Infinity;
    if (current && current < existingFirst) {
      entry.firstInquiryAt = createdAt;
    }
  }

  return Array.from(map.values())
    .map((c) => ({
      ...c,
      statuses: Array.from(c.statuses),
      inquiries: c.inquiries.sort(
        (a, b) => (toDate(b.createdAt)?.getTime() || 0) - (toDate(a.createdAt)?.getTime() || 0),
      ),
    }))
    .sort((a, b) => (toDate(b.lastInquiryAt)?.getTime() || 0) - (toDate(a.lastInquiryAt)?.getTime() || 0));
}

export async function fetchCustomers() {
  const inquiries = await fetchAllInquiries();
  return deriveCustomersFromInquiries(inquiries);
}
