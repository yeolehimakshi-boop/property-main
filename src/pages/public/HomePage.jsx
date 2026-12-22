import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Building2,
  Home as HomeIcon,
  Landmark,
  BriefcaseBusiness,
  ShieldCheck,
  Compass,
  Handshake,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useFeaturedProperties } from '../../hooks/useProperties';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PropertyGrid } from '../../components/property/PropertyGrid';
import { Button } from '../../components/common/Button';

const CATEGORIES = [
  {
    title: 'Apartments',
    subtitle: 'Curated urban residences with modern amenities',
    to: '/properties?type=apartment',
    image: '/images/properties/apartment-living.jpg',
    icon: Building2,
  },
  {
    title: 'Villas',
    subtitle: 'Private sanctuaries with landscaped courtyards',
    to: '/properties?type=villa',
    image: '/images/properties/villa-exterior.jpg',
    icon: Landmark,
  },
  {
    title: 'Residential',
    subtitle: 'Independent family homes built for lasting comfort',
    to: '/properties?type=house',
    image: '/images/properties/house-interior.jpg',
    icon: HomeIcon,
  },
  {
    title: 'Commercial',
    subtitle: 'Boutique offices and investment-grade spaces',
    to: '/properties?type=commercial',
    image: '/images/properties/commercial-office.jpg',
    icon: BriefcaseBusiness,
  },
];

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: 'Verified Listings',
    description:
      'Every published listing is reviewed for accurate specifications, transparent pricing, and clear status updates.',
  },
  {
    icon: Compass,
    title: 'Local Market Insight',
    description:
      'Focused advisory across prime residential neighborhoods and emerging commercial corridors.',
  },
  {
    icon: Handshake,
    title: 'Direct Guidance',
    description:
      'From first inquiry to scheduled walkthroughs and negotiations, you speak directly with an advisor.',
  },
  {
    icon: Sparkles,
    title: 'Thoughtful Presentation',
    description:
      'Editorial photography, clear floor details, and effortless mobile-ready browsing on every device.',
  },
];

const SERVICES = [
  {
    title: 'Property Buying Advisory',
    description:
      'Shortlisting homes that align with your lifestyle, commute, and long-term value expectations.',
  },
  {
    title: 'Residential & Commercial Leasing',
    description:
      'End-to-end support connecting quality tenants with well-maintained residences and office floors.',
  },
  {
    title: 'Listing & Seller Representation',
    description:
      'Structured property presentation, qualified inquiry handling, and smooth walkthrough coordination.',
  },
];

export function HomePage() {
  useDocumentTitle('Curated Real Estate & Property Advisory');
  const navigate = useNavigate();
  const { properties, loading, error, reload } = useFeaturedProperties(3);

  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  function handleHeroSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set('search', location.trim());
    if (type) params.set('type', type);
    if (maxPrice) params.set('maxPrice', maxPrice);
    const qs = params.toString();
    navigate(qs ? `/properties?${qs}` : '/properties');
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-[640px] items-center overflow-hidden bg-[#122620] pt-24 pb-16 lg:min-h-[700px]">
        <img
          src="/images/properties/hero-residence.jpg"
          alt="Modern luxury residence at golden hour"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F241E]/90 via-[#0F241E]/68 to-[#0F241E]/38"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#EFE3C8] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C7A66A]" aria-hidden="true" />
              Curated Residential &amp; Commercial Portfolio
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-[56px]">
              Find spaces designed for lasting living.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-lg">
              Explore thoughtfully selected apartments, private villas, and Grade-A workspaces with transparent pricing and personal advisory.
            </p>
          </div>

          {/* Hero Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-10 grid max-w-4xl gap-3 rounded-2xl border border-white/20 bg-white/95 p-3 shadow-2xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-12"
            aria-label="Search properties"
          >
            <div className="relative lg:col-span-5">
              <label htmlFor="hero-location" className="sr-only">
                Location or title
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68736E]"
                aria-hidden="true"
              />
              <input
                id="hero-location"
                type="text"
                placeholder="Locality, city, or property name..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="h-12 w-full rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] pl-10 pr-3 text-sm text-[#18221F] placeholder:text-[#76817C] focus:border-[#173F35] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="hero-type" className="sr-only">
                Property type
              </label>
              <select
                id="hero-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="h-12 w-full rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] px-3.5 text-sm text-[#18221F] focus:border-[#173F35] focus:bg-white focus:outline-none"
              >
                <option value="">All Property Types</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="house">House</option>
                <option value="commercial">Commercial</option>
                <option value="plot">Plot</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hero-budget" className="sr-only">
                Max budget
              </label>
              <select
                id="hero-budget"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-12 w-full rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] px-3.5 text-sm text-[#18221F] focus:border-[#173F35] focus:bg-white focus:outline-none"
              >
                <option value="">Any Budget</option>
                <option value="10000000">Up to ₹1 Cr</option>
                <option value="20000000">Up to ₹2 Cr</option>
                <option value="35000000">Up to ₹3.5 Cr</option>
                <option value="60000000">Up to ₹6 Cr</option>
              </select>
            </div>

            <Button type="submit" size="lg" className="h-12 w-full lg:col-span-2">
              Search
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-medium text-white/75 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
              Direct Owner &amp; Builder Listings
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
              No Account Required to Inquire
            </span>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
                Featured Selection
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
                Handpicked properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173F35] hover:text-[#102F28]"
            >
              View all listings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <PropertyGrid
              properties={properties}
              loading={loading}
              error={error}
              onRetry={reload}
              skeletonCount={3}
              emptyTitle="New listings coming soon"
              emptyDescription="Check back soon or contact our team with your property requirements."
              emptyAction={
                <Link to="/contact">
                  <Button>Get in Touch</Button>
                </Link>
              }
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-[#E5E9E6] bg-white py-20">
        <div className="container-page">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
              Browse by Category
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
              Spaces for every stage
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  to={cat.to}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#122620]"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F241E]/90 via-[#0F241E]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                      <Icon className="h-4.5 w-4.5 text-[#DFC48E]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{cat.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">{cat.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
                Why Choose EstatePro
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
                Clarity and trust in every property decision.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#68736E]">
                Real estate decisions deserve accurate information, calm guidance, and quick follow-through. We pair curated listings with a modern inquiry workflow so buyers and renters never feel left in the dark.
              </p>
              <Link to="/about" className="mt-7 inline-block">
                <Button variant="secondary">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="card-surface p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1EE] text-[#173F35]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#18221F]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#68736E]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-t border-[#E5E9E6] bg-white py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#173F35]">
                Advisory Services
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#18221F] sm:text-4xl">
                How we help you move forward
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173F35] hover:text-[#102F28]"
            >
              Explore all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service, index) => (
              <div key={service.title} className="card-surface flex flex-col p-6">
                <span className="text-xs font-bold tracking-wider text-[#C7A66A]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#18221F]">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#68736E]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#173F35] px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#DFC48E]">
                  Start a Conversation
                </p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                  Looking for a specific neighborhood or home?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  Tell us your preferences and timeline. Our advisory team will share matching options—including upcoming listings.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button variant="accent" size="lg">
                    Get in Touch
                  </Button>
                </Link>
                <Link to="/properties">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20"
                  >
                    Browse Portfolio
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
