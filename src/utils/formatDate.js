import { format, formatDistanceToNow, isValid } from 'date-fns';

export function toDate(value) {
  if (!value) return null;
  if (typeof value?.toDate === 'function') {
    const d = value.toDate();
    return isValid(d) ? d : null;
  }
  if (value instanceof Date) return isValid(value) ? value : null;
  const d = new Date(value);
  return isValid(d) ? d : null;
}

export function formatDate(value, pattern = 'dd MMM yyyy') {
  const d = toDate(value);
  if (!d) return '—';
  return format(d, pattern);
}

export function formatDateTime(value) {
  const d = toDate(value);
  if (!d) return '—';
  return format(d, 'dd MMM yyyy, hh:mm a');
}

export function formatRelativeTime(value) {
  const d = toDate(value);
  if (!d) return '—';
  return formatDistanceToNow(d, { addSuffix: true });
}
