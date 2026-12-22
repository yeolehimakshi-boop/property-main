import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { inquirySchema } from '../../features/inquiries/inquirySchema';
import { submitInquiry } from '../../features/inquiries/inquiryService';
import { CONTACT_METHODS } from '../../lib/constants';
import { Input, Textarea } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

export function InquiryForm({
  propertyId = null,
  propertyTitle = null,
  source = 'contact_page',
  heading = 'Send an Inquiry',
  subtitle = 'Share your details and our advisory team will respond promptly.',
}) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      preferredContactMethod: 'phone',
      message: propertyTitle
        ? `Hello, I am interested in "${propertyTitle}". Please share more details and viewing availability.`
        : '',
    },
  });

  async function onSubmit(values) {
    try {
      await submitInquiry({
        propertyId,
        propertyTitleSnapshot: propertyTitle || 'General Inquiry',
        customer: {
          name: values.name,
          email: values.email,
          phone: values.phone,
        },
        message: values.message,
        preferredContactMethod: values.preferredContactMethod,
        source,
      });
      setSubmitted(true);
      toast.success('Inquiry submitted successfully.');
      reset();
    } catch (err) {
      toast.error(err?.message || 'Unable to send your inquiry. Please try again.');
    }
  }

  if (submitted) {
    return (
      <div className="card-surface p-6 text-center sm:p-8" role="status" aria-live="polite">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F6F0] text-[#21845B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-[#18221F]">Thank you for reaching out</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#68736E]">
          Your inquiry has been received and saved. A member of our team will contact you shortly.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="card-surface p-6 sm:p-7">
      <h3 className="text-lg font-semibold text-[#18221F]">{heading}</h3>
      {subtitle && <p className="mt-1 text-sm text-[#68736E]">{subtitle}</p>}

      {propertyTitle && (
        <div className="mt-4 rounded-xl border border-[#DCE5E0] bg-[#EAF1EE]/60 px-3.5 py-2.5 text-xs text-[#173F35]">
          <span className="font-semibold">Property:</span> {propertyTitle}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4" noValidate>
        <Input
          label="Full Name"
          placeholder="Your full name"
          required
          error={errors.name?.message}
          {...register('name')}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            required
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>

        <Select
          label="Preferred Contact Method"
          options={CONTACT_METHODS}
          error={errors.preferredContactMethod?.message}
          {...register('preferredContactMethod')}
        />

        <Textarea
          label="Message"
          rows={4}
          placeholder="Tell us what you are looking for or your preferred viewing time..."
          required
          error={errors.message?.message}
          {...register('message')}
        />

        <Button type="submit" className="w-full" loading={isSubmitting}>
          <Send className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
        </Button>

        <p className="text-center text-[11px] text-[#68736E]">
          No account required. Your contact details remain private with our advisory team.
        </p>
      </form>
    </div>
  );
}
