import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone number.')
    .max(20, 'Phone number is too long.')
    .regex(/^[+\d\s\-()]+$/, 'Phone number contains invalid characters.'),
  preferredContactMethod: z.enum(['phone', 'email', 'whatsapp']).default('phone'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a short message (at least 10 characters).')
    .max(2000, 'Message must be 2000 characters or fewer.'),
});
