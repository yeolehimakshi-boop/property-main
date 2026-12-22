import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useBusinessSettings } from '../../hooks/useBusinessSettings';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { InquiryForm } from '../../components/inquiry/InquiryForm';

export function ContactPage() {
  useDocumentTitle('Contact');
  const { settings } = useBusinessSettings();

  const details = [
    {
      icon: Phone,
      label: 'Phone',
      value: settings.phone,
      href: `tel:${settings.phone}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: settings.address,
    },
    {
      icon: Clock,
      label: 'Opening Hours',
      value: settings.openingHours,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
            Contact EstatePro
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
            Let’s talk about your next property
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#68736E]">
            Whether you are exploring a listing, planning a visit, or listing a property with us, send a note and we will get back promptly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="card-surface flex items-start gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF1EE] text-[#173F35]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#68736E]">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block text-sm font-semibold text-[#18221F] hover:text-[#173F35]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#18221F]">{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              source="contact_page"
              heading="Send a General Inquiry"
              subtitle="Share your preferred localities, property type, budget, or questions."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
