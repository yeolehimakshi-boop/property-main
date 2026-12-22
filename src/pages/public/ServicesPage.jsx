import { Link } from 'react-router-dom';
import {
  Home as HomeIcon,
  KeyRound,
  BriefcaseBusiness,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Button } from '../../components/common/Button';

const SERVICES = [
  {
    icon: HomeIcon,
    title: 'Residential Sales Advisory',
    description:
      'Guided shortlisting for apartments, independent houses, and luxury villas matched to your preferred localities, floor plans, and budget.',
    points: [
      'Neighborhood & connectivity comparison',
      'Coordinated private site walkthroughs',
      'Offer strategy & transaction follow-through',
    ],
  },
  {
    icon: KeyRound,
    title: 'Residential Leasing',
    description:
      'Helping families and relocating professionals secure move-in ready homes with clear lease timelines and transparent monthly terms.',
    points: [
      'Curated semi & fully furnished options',
      'Flexible viewing schedules',
      'Prompt landlord coordination',
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Commercial Spaces',
    description:
      'Grade-A offices, studio floorplates, and boutique retail units suited for growing teams and long-term business positioning.',
    points: [
      'Plug-and-play & bare-shell evaluation',
      'Parking & infrastructure checks',
      'Dedicated lease advisory',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Listing Management for Owners',
    description:
      'Structured digital presentation, qualified inquiry screening, and centralized tracking so owners stay informed at every step.',
    points: [
      'Editorial listing preparation',
      'Qualified buyer & tenant inquiries',
      'Real-time status updates',
    ],
  },
];

export function ServicesPage() {
  useDocumentTitle('Services');

  return (
    <div className="py-12 sm:py-16">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
            Our Services
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
            End-to-end property guidance
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#68736E]">
            We focus on clear communication, curated options, and practical advisory across buying, renting, and listing properties.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="card-surface flex flex-col p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF1EE] text-[#173F35]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-[#18221F]">{service.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#68736E]">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#E5E9E6] pt-4 text-sm text-[#3F4A45]">
                  {service.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C7A66A]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-14 card-surface flex flex-col items-start justify-between gap-6 bg-[#173F35] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Need help choosing the right property?</h2>
            <p className="mt-1.5 text-sm text-white/80">
              Share your requirements and our team will prepare a shortlist tailored to you.
            </p>
          </div>
          <Link to="/contact">
            <Button variant="accent">
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
