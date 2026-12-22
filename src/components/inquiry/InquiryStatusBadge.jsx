import {
  getInquiryStatusMeta,
  getInquiryPriorityMeta,
} from '../../features/inquiries/inquiryUtils';
import { cn } from '../../utils/validators';

export function InquiryStatusBadge({ status }) {
  const meta = getInquiryStatusMeta(status);
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function InquiryPriorityBadge({ priority }) {
  const meta = getInquiryPriorityMeta(priority);
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}
