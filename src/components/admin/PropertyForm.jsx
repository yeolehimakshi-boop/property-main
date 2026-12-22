import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Upload,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Star,
  Plus,
  Image as ImageIcon,
  Save,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  PROPERTY_PURPOSES,
  PROPERTY_TYPES,
  PROPERTY_STATUSES,
  PRICE_UNITS,
  AREA_UNITS,
  FURNISHING_OPTIONS,
  COMMON_AMENITIES,
} from '../../lib/constants';
import {
  EMPTY_PROPERTY_VALUES,
  propertyDraftSchema,
  propertyPublishSchema,
} from '../../features/properties/propertySchema';
import {
  uploadPropertyImage,
  deletePropertyImageAsset,
} from '../../features/properties/propertyService';
import { isValidImageFile, slugify, cn } from '../../utils/validators';
import { Input, Textarea } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

export function PropertyForm({
  initialValues = null,
  propertyId = 'new',
  onSave,
  onCancel,
  mode = 'create',
}) {
  const [savingIntent, setSavingIntent] = useState(null); // 'draft' | 'published'
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [customAmenity, setCustomAmenity] = useState('');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const { register, watch, setValue, getValues, reset } = useForm({
    defaultValues: initialValues
      ? {
          ...EMPTY_PROPERTY_VALUES,
          ...initialValues,
          price: { ...EMPTY_PROPERTY_VALUES.price, ...(initialValues.price || {}) },
          location: { ...EMPTY_PROPERTY_VALUES.location, ...(initialValues.location || {}) },
          specifications: {
            ...EMPTY_PROPERTY_VALUES.specifications,
            ...(initialValues.specifications || {}),
          },
          amenities: Array.isArray(initialValues.amenities) ? initialValues.amenities : [],
          images: Array.isArray(initialValues.images) ? initialValues.images : [],
        }
      : EMPTY_PROPERTY_VALUES,
  });

  useEffect(() => {
    if (initialValues) {
      reset({
        ...EMPTY_PROPERTY_VALUES,
        ...initialValues,
        price: { ...EMPTY_PROPERTY_VALUES.price, ...(initialValues.price || {}) },
        location: { ...EMPTY_PROPERTY_VALUES.location, ...(initialValues.location || {}) },
        specifications: {
          ...EMPTY_PROPERTY_VALUES.specifications,
          ...(initialValues.specifications || {}),
        },
        amenities: Array.isArray(initialValues.amenities) ? initialValues.amenities : [],
        images: Array.isArray(initialValues.images) ? initialValues.images : [],
      });
    }
  }, [initialValues, reset]);

  const titleValue = watch('title');
  const images = watch('images') || [];
  const amenities = watch('amenities') || [];
  const featured = watch('featured');

  useEffect(() => {
    if (mode === 'create' && titleValue) {
      setValue('slug', slugify(titleValue));
    }
  }, [titleValue, mode, setValue]);

  function getError(path) {
    return fieldErrors[path];
  }

  function mapZodErrors(zodError) {
    const mapped = {};
    for (const issue of zodError.issues) {
      const key = issue.path.join('.');
      if (!mapped[key]) mapped[key] = issue.message;
    }
    return mapped;
  }

  async function handleSave(visibility) {
    setFormError('');
    setFieldErrors({});
    const raw = getValues();
    const candidate = { ...raw, visibility };
    const schema = visibility === 'published' ? propertyPublishSchema : propertyDraftSchema;
    const parsed = schema.safeParse(candidate);

    if (!parsed.success) {
      const errs = mapZodErrors(parsed.error);
      setFieldErrors(errs);
      const firstMessage = parsed.error.issues[0]?.message || 'Please review highlighted fields.';
      setFormError(firstMessage);
      toast.error(firstMessage);
      return;
    }

    setSavingIntent(visibility);
    try {
      await onSave({
        ...parsed.data,
        visibility,
        slug: parsed.data.slug?.trim() ? slugify(parsed.data.slug) : slugify(parsed.data.title),
      });
    } catch (err) {
      const msg = err?.message || 'Unable to save property.';
      setFormError(msg);
      toast.error(msg);
    } finally {
      setSavingIntent(null);
    }
  }

  async function handleFileSelect(e) {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const validFiles = [];
    for (const file of files) {
      const check = isValidImageFile(file);
      if (!check.valid) {
        toast.error(`${file.name}: ${check.error}`);
      } else {
        validFiles.push(file);
      }
    }
    if (validFiles.length === 0) return;

    setUploading(true);
    setUploadProgress(0);
    const added = [];
    try {
      for (let i = 0; i < validFiles.length; i += 1) {
        const uploaded = await uploadPropertyImage(
          validFiles[i],
          propertyId === 'new' ? 'drafts' : propertyId,
          (pct) => {
            const overall = Math.round(((i + pct / 100) / validFiles.length) * 100);
            setUploadProgress(overall);
          },
        );
        added.push({
          ...uploaded,
          order: images.length + added.length,
        });
      }
      setValue('images', [...images, ...added], { shouldDirty: true });
      setFieldErrors((prev) => ({ ...prev, images: undefined }));
      toast.success(`${added.length} image${added.length > 1 ? 's' : ''} added.`);
    } catch (err) {
      toast.error(err?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  async function handleRemoveImage(index) {
    const target = images[index];
    if (target?.storagePath) {
      await deletePropertyImageAsset(target.storagePath);
    }
    const next = images.filter((_, idx) => idx !== index).map((img, idx) => ({ ...img, order: idx }));
    setValue('images', next, { shouldDirty: true });
  }

  function moveImage(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    const copy = [...images];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, moved);
    setValue(
      'images',
      copy.map((img, idx) => ({ ...img, order: idx })),
      { shouldDirty: true },
    );
  }

  function updateImageAlt(index, alt) {
    const copy = [...images];
    copy[index] = { ...copy[index], alt };
    setValue('images', copy, { shouldDirty: true });
  }

  function toggleAmenity(label) {
    const exists = amenities.includes(label);
    const next = exists ? amenities.filter((a) => a !== label) : [...amenities, label];
    setValue('amenities', next, { shouldDirty: true });
  }

  function addCustomAmenity() {
    const clean = customAmenity.trim();
    if (!clean) return;
    if (!amenities.includes(clean)) {
      setValue('amenities', [...amenities, clean], { shouldDirty: true });
    }
    setCustomAmenity('');
  }

  const allAmenityChoices = Array.from(new Set([...COMMON_AMENITIES, ...amenities]));

  return (
    <div className="space-y-6 pb-20">
      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-[#F0C7C7] bg-[#FCECEC] px-4 py-3 text-sm text-[#A23535]"
        >
          {formError}
        </div>
      )}

      {/* Core Information */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Core Information</h2>
        <p className="mt-1 text-xs text-[#68736E]">
          Primary listing title, description, purpose, and publication state.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Input
              label="Property Title"
              placeholder="e.g., Modern 3 BHK Residence at Baner"
              required
              error={getError('title')}
              {...register('title')}
            />
          </div>

          <Input
            label="URL Slug"
            placeholder="modern-3-bhk-residence-at-baner"
            hint="Auto-generated from the title; editable if needed."
            error={getError('slug')}
            {...register('slug')}
          />

          <Select
            label="Listing Purpose"
            options={PROPERTY_PURPOSES}
            error={getError('purpose')}
            {...register('purpose')}
          />

          <Select
            label="Property Type"
            options={PROPERTY_TYPES}
            error={getError('propertyType')}
            {...register('propertyType')}
          />

          <Select
            label="Availability Status"
            options={PROPERTY_STATUSES}
            error={getError('status')}
            {...register('status')}
          />

          <div className="md:col-span-2">
            <Textarea
              label="Description"
              rows={5}
              placeholder="Describe the layout, natural light, neighborhood highlights, and key selling points..."
              error={getError('description')}
              {...register('description')}
            />
          </div>

          <label className="md:col-span-2 inline-flex items-center gap-3 rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] px-4 py-3 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(featured)}
              onChange={(e) => setValue('featured', e.target.checked, { shouldDirty: true })}
              className="h-4 w-4 rounded accent-[#173F35]"
            />
            <span className="flex items-center gap-1.5 text-sm font-medium text-[#18221F]">
              <Star className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
              Feature this listing on the home page
            </span>
          </label>
        </div>
      </section>

      {/* Pricing */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Pricing</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Input
            label="Amount"
            type="number"
            min="0"
            step="any"
            placeholder="e.g., 13500000"
            error={getError('price.amount')}
            {...register('price.amount')}
          />
          <Select
            label="Currency"
            options={[
              { value: 'INR', label: 'INR (₹)' },
              { value: 'USD', label: 'USD ($)' },
            ]}
            {...register('price.currency')}
          />
          <Select
            label="Price Unit"
            options={PRICE_UNITS}
            {...register('price.unit')}
          />
        </div>
      </section>

      {/* Location */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Location</h2>
        <p className="mt-1 text-xs text-[#68736E]">
          Only the public display address is shown to website visitors.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Input
            label="City"
            placeholder="Pune"
            error={getError('location.city')}
            {...register('location.city')}
          />
          <Input
            label="Locality / Area"
            placeholder="Baner"
            error={getError('location.locality')}
            {...register('location.locality')}
          />
          <Input
            label="State"
            placeholder="Maharashtra"
            {...register('location.state')}
          />
          <Input
            label="Postal Code"
            placeholder="411045"
            {...register('location.postalCode')}
          />
          <div className="sm:col-span-2">
            <Input
              label="Public Display Address"
              placeholder="e.g., Baner Hills Road, Baner, Pune"
              hint="Avoid placing sensitive private owner unit numbers here."
              {...register('location.displayAddress')}
            />
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Property Specifications</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Built-up Area"
            type="number"
            min="0"
            placeholder="1680"
            error={getError('specifications.area')}
            {...register('specifications.area')}
          />
          <Select
            label="Area Unit"
            options={AREA_UNITS}
            {...register('specifications.areaUnit')}
          />
          <Input
            label="Bedrooms"
            type="number"
            min="0"
            {...register('specifications.bedrooms')}
          />
          <Input
            label="Bathrooms"
            type="number"
            min="0"
            {...register('specifications.bathrooms')}
          />
          <Input
            label="Balconies"
            type="number"
            min="0"
            {...register('specifications.balconies')}
          />
          <Input
            label="Parking Spaces"
            type="number"
            min="0"
            {...register('specifications.parking')}
          />
          <Select
            label="Furnishing Status"
            options={FURNISHING_OPTIONS}
            {...register('specifications.furnishing')}
          />
          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Floor"
              placeholder="9"
              {...register('specifications.floor')}
            />
            <Input
              label="Total Floors"
              placeholder="16"
              {...register('specifications.totalFloors')}
            />
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Amenities &amp; Features</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {allAmenityChoices.map((label) => {
            const active = amenities.includes(label);
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleAmenity(label)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  active
                    ? 'border-[#173F35] bg-[#173F35] text-white'
                    : 'border-[#E5E9E6] bg-[#F7F8F6] text-[#4B5651] hover:border-[#C5D8D1] hover:bg-[#EAF1EE]',
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex max-w-md gap-2">
          <Input
            placeholder="Add custom amenity..."
            value={customAmenity}
            onChange={(e) => setCustomAmenity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCustomAmenity();
              }
            }}
          />
          <Button variant="secondary" onClick={addCustomAmenity}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </Button>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="card-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#18221F]">Property Images</h2>
            <p className="mt-1 text-xs text-[#68736E]">
              The first image serves as the cover photo. JPG, PNG, WebP or AVIF up to 8 MB each.
            </p>
          </div>
          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#173F35] px-4 text-sm font-medium text-white transition-colors hover:bg-[#102F28]">
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{uploading ? `Uploading ${uploadProgress}%` : 'Upload Images'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              disabled={uploading}
              onChange={handleFileSelect}
              className="sr-only"
            />
          </label>
        </div>

        {getError('images') && (
          <p className="mt-3 text-xs font-medium text-[#C24141]">{getError('images')}</p>
        )}

        {uploading && (
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E5E9E6]">
            <div
              className="h-full bg-[#173F35] transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        )}

        {images.length === 0 ? (
          <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D6DFDA] bg-[#F7F8F6] px-6 py-12 text-center">
            <ImageIcon className="h-8 w-8 text-[#8A948F]" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-[#44504A]">No images uploaded yet</p>
            <p className="mt-1 text-xs text-[#68736E]">
              Upload at least one cover photo before publishing this listing.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img, idx) => (
              <div
                key={`${img.url.slice(0, 32)}-${idx}`}
                className="overflow-hidden rounded-xl border border-[#E5E9E6] bg-[#F7F8F6]"
              >
                <div className="relative aspect-[4/3] bg-[#ECEFED]">
                  <img
                    src={img.url}
                    alt={img.alt || `Property image ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {idx === 0 && (
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#173F35] px-2.5 py-0.5 text-[11px] font-medium text-white">
                      Cover Photo
                    </span>
                  )}
                </div>
                <div className="space-y-2.5 p-3">
                  <input
                    type="text"
                    placeholder="Alt text description"
                    value={img.alt || ''}
                    onChange={(e) => updateImageAlt(idx, e.target.value)}
                    className="h-9 w-full rounded-lg border border-[#E5E9E6] bg-white px-2.5 text-xs text-[#18221F] focus:border-[#173F35] focus:outline-none"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveImage(idx, -1)}
                        aria-label="Move image left"
                        className="rounded-lg border border-[#E5E9E6] bg-white p-1.5 text-[#44504A] hover:bg-[#EAF1EE] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === images.length - 1}
                        onClick={() => moveImage(idx, 1)}
                        aria-label="Move image right"
                        className="rounded-lg border border-[#E5E9E6] bg-white p-1.5 text-[#44504A] hover:bg-[#EAF1EE] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label="Remove image"
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#C24141] hover:bg-[#FCECEC] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Internal Notes */}
      <section className="card-surface p-6">
        <h2 className="text-base font-semibold text-[#18221F]">Internal Notes (Admin Only)</h2>
        <p className="mt-1 text-xs text-[#68736E]">
          Private reminders, owner contact preferences, or verification checklists. Never displayed publicly.
        </p>
        <div className="mt-4">
          <Textarea
            rows={3}
            placeholder="e.g., Owner prefers weekend site visits after 11 AM..."
            {...register('internalNotes')}
          />
        </div>
      </section>

      {/* Sticky action bar */}
      <div className="card-surface sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 shadow-lg">
        <Button variant="ghost" onClick={onCancel} disabled={Boolean(savingIntent)}>
          Cancel
        </Button>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            loading={savingIntent === 'draft'}
            disabled={Boolean(savingIntent) || uploading}
            onClick={() => handleSave('draft')}
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save as Draft
          </Button>
          <Button
            loading={savingIntent === 'published'}
            disabled={Boolean(savingIntent) || uploading}
            onClick={() => handleSave('published')}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {mode === 'edit' ? 'Save & Publish' : 'Publish Listing'}
          </Button>
        </div>
      </div>
    </div>
  );
}
