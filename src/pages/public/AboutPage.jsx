import { Link } from 'react-router-dom';
import { ShieldCheck, Compass, HeartHandshake, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Button } from '../../components/common/Button';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Transparency First',
    description:
      'Clear pricing units, honest availability statuses, and zero hidden surprises across every listing we represent.',
  },
  {
    icon: Compass,
    title: 'Curated Over Crowded',
    description:
      'Rather than overwhelming visitors with duplicate ads, we maintain a focused portfolio of properties worth seeing.',
  },
  {
    icon: HeartHandshake,
    title: 'Human Advisory',
    description:
      'Real-estate decisions are personal. Our advisors prioritize long-term fit over rushed transactions.',
  },
];

export function AboutPage() {
  useDocumentTitle('About Us');

  return (
    <div className="py-12 sm:py-16">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
              About EstatePro
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl lg:text-5xl">
              A calmer, clearer way to discover property.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#55615C]">
              EstatePro combines a modern digital storefront with hands-on real-estate management. Every listing displayed here is managed directly from our internal portal so availability, pricing, and details stay accurate.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#55615C]">
              Whether you are searching for a family residence, an architectural villa, or a sunlit office floor for your team, our process keeps communication direct and straightforward.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/properties">
                <Button>
                  Explore Properties
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary">Talk to an Advisor</Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#E5E9E6] bg-[#ECEFED] shadow-sm">
              <img
                src="/images/properties/penthouse-terrace.jpg"
                alt="Architectural penthouse terrace at dusk"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
              Our Principles
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#18221F]">
              Built on straightforward values
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="card-surface p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1EE] text-[#173F35]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#18221F]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#68736E]">{val.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
