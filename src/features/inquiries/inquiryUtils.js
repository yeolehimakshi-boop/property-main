import { INQUIRY_STATUSES, INQUIRY_PRIORITIES } from '../../lib/constants';
import { toDate } from '../../utils/formatDate';

export function getInquiryStatusMeta(status) {
  switch (status) {
    case 'new':
      return {
        label: 'New',
        className: 'bg-[#EAF1EE] text-[#173F35] border-[#C5D8D1]',
      };
    case 'contacted':
      return {
        label: 'Contacted',
        className: 'bg-[#E9F6F0] text-[#1C6B4B] border-[#C6E8D8]',
      };
    case 'follow_up':
      return {
        label: 'Follow Up',
        className: 'bg-[#FDF4E4] text-[#9A6516] border-[#F2DCB1]',
      };
    case 'closed':
      return {
        label: 'Closed',
        className: 'bg-[#F0F2F1] text-[#45504B] border-[#D8DFDB]',
      };
    case 'spam':
      return {
        label: 'Spam',
        className: 'bg-[#FCECEC] text-[#A23535] border-[#F3CACA]',
      };
    default:
      return {
        label: INQUIRY_STATUSES.find((s) => s.value === status)?.label || 'Unknown',
        className: 'bg-[#F0F2F1] text-[#45504B] border-[#D8DFDB]',
      };
  }
}

export function getInquiryPriorityMeta(priority) {
  switch (priority) {
    case 'high':
      return {
        label: 'High',
        className: 'bg-[#FCECEC] text-[#A23535] border-[#F3CACA]',
      };
    case 'normal':
      return {
        label: 'Normal',
        className: 'bg-[#F7F1E5] text-[#8A6A2F] border-[#E7D8B6]',
      };
    case 'low':
      return {
        label: 'Low',
        className: 'bg-[#F0F2F1] text-[#59645F] border-[#D8DFDB]',
      };
    default:
      return {
        label: INQUIRY_PRIORITIES.find((p) => p.value === priority)?.label || 'Normal',
        className: 'bg-[#F0F2F1] text-[#59645F] border-[#D8DFDB]',
      };
  }
}

export function filterInquiries(inquiries, { search = '', status = '', priority = '' } = {}) {
  const q = search.trim().toLowerCase();
  return inquiries
    .filter((inq) => {
      if (status && inq.status !== status) return false;
      if (priority && inq.priority !== priority) return false;
      if (q) {
        const hay = [
          inq.customer?.name,
          inq.customer?.email,
          inq.customer?.phone,
          inq.propertyTitleSnapshot,
          inq.message,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const da = toDate(a.createdAt)?.getTime() || 0;
      const db = toDate(b.createdAt)?.getTime() || 0;
      return db - da;
    });
}
