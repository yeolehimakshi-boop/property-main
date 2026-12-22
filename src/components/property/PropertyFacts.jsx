import {
  BedDouble,
  Bath,
  Maximize2,
  Car,
  Armchair,
  Layers,
  Wind,
  Building2,
} from 'lucide-react';
import { getFurnishingLabel, getPropertyTypeLabel } from '../../features/properties/propertyUtils';

export function PropertyFacts({ property }) {
  const specs = property?.specifications || {};
  const facts = [
    {
      label: 'Type',
      value: getPropertyTypeLabel(property.propertyType),
      icon: Building2,
    },
    specs.area > 0 && {
      label: 'Built-up Area',
      value: `${Number(specs.area).toLocaleString('en-IN')} ${specs.areaUnit || 'sqft'}`,
      icon: Maximize2,
    },
    specs.bedrooms > 0 && {
      label: 'Bedrooms',
      value: `${specs.bedrooms}`,
      icon: BedDouble,
    },
    specs.bathrooms > 0 && {
      label: 'Bathrooms',
      value: `${specs.bathrooms}`,
      icon: Bath,
    },
    specs.balconies > 0 && {
      label: 'Balconies',
      value: `${specs.balconies}`,
      icon: Wind,
    },
    {
      label: 'Furnishing',
      value: getFurnishingLabel(specs.furnishing),
      icon: Armchair,
    },
    specs.parking >= 0 && {
      label: 'Parking',
      value: specs.parking > 0 ? `${specs.parking} Space${specs.parking > 1 ? 's' : ''}` : 'None',
      icon: Car,
    },
    (specs.floor || specs.totalFloors) && {
      label: 'Floor',
      value: [specs.floor, specs.totalFloors ? `of ${specs.totalFloors}` : '']
        .filter(Boolean)
        .join(' '),
      icon: Layers,
    },
  ].filter(Boolean);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {facts.map((fact) => {
        const Icon = fact.icon;
        return (
          <div
            key={fact.label}
            className="rounded-xl border border-[#E5E9E6] bg-[#F7F8F6] p-3.5"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[#68736E]">
              <Icon className="h-3.5 w-3.5 text-[#173F35]" aria-hidden="true" />
              <span>{fact.label}</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#18221F]">{fact.value}</p>
          </div>
        );
      })}
    </div>
  );
}
