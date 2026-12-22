export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function isValidImageFile(file) {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
  const maxBytes = 8 * 1024 * 1024;
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only JPG, PNG, WebP, or AVIF images are allowed.' };
  }
  if (file.size > maxBytes) {
    return { valid: false, error: 'Each image must be 8 MB or smaller.' };
  }
  return { valid: true };
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function normalizeEmail(email = '') {
  return String(email).trim().toLowerCase();
}

export function normalizePhone(phone = '') {
  return String(phone).replace(/[^\d+]/g, '').trim();
}
