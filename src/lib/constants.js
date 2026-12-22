export const PROPERTY_PURPOSES = [
  { value: 'sale', label: 'For Sale' },
  { value: 'rent', label: 'For Rent' },
];

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'villa', label: 'Villa' },
  { value: 'plot', label: 'Plot' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'other', label: 'Other' },
];

export const PROPERTY_STATUSES = [
  { value: 'available', label: 'Available' },
  { value: 'under_offer', label: 'Under Offer' },
  { value: 'sold', label: 'Sold' },
  { value: 'rented', label: 'Rented' },
  { value: 'archived', label: 'Archived' },
];

export const PUBLIC_ELIGIBLE_STATUSES = ['available', 'under_offer', 'sold', 'rented'];

export const PROPERTY_VISIBILITIES = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
];

export const PRICE_UNITS = [
  { value: 'total', label: 'Total Price' },
  { value: 'per_month', label: 'Per Month' },
  { value: 'per_sqft', label: 'Per Sq. Ft.' },
];

export const AREA_UNITS = [
  { value: 'sqft', label: 'Sq. Ft.' },
  { value: 'sqm', label: 'Sq. M.' },
  { value: 'sqyd', label: 'Sq. Yd.' },
];

export const FURNISHING_OPTIONS = [
  { value: 'unfurnished', label: 'Unfurnished' },
  { value: 'semi_furnished', label: 'Semi-Furnished' },
  { value: 'fully_furnished', label: 'Fully Furnished' },
];

export const COMMON_AMENITIES = [
  'Lift',
  '24/7 Security',
  'CCTV Surveillance',
  'Gym',
  'Swimming Pool',
  'Clubhouse',
  'Power Backup',
  'Covered Parking',
  'Landscaped Garden',
  'Children Play Area',
  'Intercom',
  'Rainwater Harvesting',
  'EV Charging',
  'Terrace Lounge',
  'Conference Room',
  'High-Speed Internet',
];

export const INQUIRY_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'follow_up', label: 'Follow Up' },
  { value: 'closed', label: 'Closed' },
  { value: 'spam', label: 'Spam' },
];

export const INQUIRY_PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
];

export const CONTACT_METHODS = [
  { value: 'phone', label: 'Phone Call' },
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export const DEFAULT_BUSINESS_SETTINGS = {
  businessName: 'EstatePro',
  tagline: 'Curated Residences & Commercial Advisory',
  phone: '+91 98230 00000',
  email: 'hello@estatepro.in',
  address: 'Baner Road, Pune, Maharashtra 411045',
  openingHours: 'Mon – Sat: 9:30 AM – 7:00 PM',
  whatsapp: '+91 98230 00000',
  reraNote: 'Sample brand details for local setup. Update via Admin Settings.',
  social: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  },
};

export const DEMO_ADMIN_EMAIL = 'admin@estatepro.in';
export const DEMO_ADMIN_PASSWORD = 'Password@123';
export const DEMO_STORAGE_KEYS = {
  properties: 'estatepro_demo_properties_v1',
  inquiries: 'estatepro_demo_inquiries_v1',
  settings: 'estatepro_demo_settings_v1',
  adminSession: 'estatepro_demo_admin_session_v1',
};
