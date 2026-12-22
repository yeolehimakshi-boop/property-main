import { z } from 'zod';

export const propertyImageSchema = z.object({
  url: z.string().min(1, 'Image URL is required'),
  storagePath: z.string().optional().default(''),
  alt: z.string().max(180).optional().default('Property photo'),
  order: z.number().int().min(0).default(0),
});

export const propertyDraftSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(140),
  slug: z.string().trim().max(160).optional().default(''),
  description: z.string().trim().max(4000).optional().default(''),
  purpose: z.enum(['sale', 'rent']).default('sale'),
  propertyType: z.enum(['apartment', 'house', 'villa', 'plot', 'commercial', 'other']).default('apartment'),
  status: z.enum(['available', 'under_offer', 'sold', 'rented', 'archived']).default('available'),
  visibility: z.enum(['draft', 'published']).default('draft'),
  featured: z.boolean().default(false),
  price: z.object({
    amount: z.coerce.number().min(0, 'Price must be 0 or greater').default(0),
    currency: z.string().default('INR'),
    unit: z.enum(['total', 'per_month', 'per_sqft']).default('total'),
  }),
  location: z.object({
    city: z.string().trim().max(80).optional().default(''),
    locality: z.string().trim().max(100).optional().default(''),
    state: z.string().trim().max(80).optional().default('Maharashtra'),
    postalCode: z.string().trim().max(16).optional().default(''),
    displayAddress: z.string().trim().max(200).optional().default(''),
  }),
  specifications: z.object({
    bedrooms: z.coerce.number().int().min(0).max(30).default(0),
    bathrooms: z.coerce.number().int().min(0).max(30).default(0),
    balconies: z.coerce.number().int().min(0).max(20).default(0),
    area: z.coerce.number().min(0).default(0),
    areaUnit: z.enum(['sqft', 'sqm', 'sqyd']).default('sqft'),
    furnishing: z.enum(['unfurnished', 'semi_furnished', 'fully_furnished']).default('unfurnished'),
    parking: z.coerce.number().int().min(0).max(50).default(0),
    floor: z.string().trim().max(20).optional().default(''),
    totalFloors: z.string().trim().max(20).optional().default(''),
  }),
  amenities: z.array(z.string()).default([]),
  images: z.array(propertyImageSchema).default([]),
  internalNotes: z.string().max(2000).optional().default(''),
});

export const propertyPublishSchema = propertyDraftSchema.superRefine((data, ctx) => {
  if (!data.description || data.description.trim().length < 20) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['description'],
      message: 'Description must be at least 20 characters before publishing.',
    });
  }
  if (!data.price.amount || data.price.amount <= 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['price', 'amount'],
      message: 'A positive price is required before publishing.',
    });
  }
  if (!data.location.city || data.location.city.trim().length < 2) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['location', 'city'],
      message: 'City is required before publishing.',
    });
  }
  if (!data.location.locality || data.location.locality.trim().length < 2) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['location', 'locality'],
      message: 'Locality / area is required before publishing.',
    });
  }
  if (!data.specifications.area || data.specifications.area <= 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['specifications', 'area'],
      message: 'Built-up area is required before publishing.',
    });
  }
  if (!data.images || data.images.length === 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['images'],
      message: 'Upload at least one cover image before publishing.',
    });
  }
});

export const EMPTY_PROPERTY_VALUES = {
  title: '',
  slug: '',
  description: '',
  purpose: 'sale',
  propertyType: 'apartment',
  status: 'available',
  visibility: 'draft',
  featured: false,
  price: { amount: '', currency: 'INR', unit: 'total' },
  location: {
    city: 'Pune',
    locality: '',
    state: 'Maharashtra',
    postalCode: '',
    displayAddress: '',
  },
  specifications: {
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    area: '',
    areaUnit: 'sqft',
    furnishing: 'semi_furnished',
    parking: 1,
    floor: '',
    totalFloors: '',
  },
  amenities: ['Lift', '24/7 Security', 'Covered Parking'],
  images: [],
  internalNotes: '',
};
