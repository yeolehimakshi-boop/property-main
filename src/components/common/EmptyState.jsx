import { Building2 } from 'lucide-react';

export function EmptyState({ icon = Building2, title, description, action }) {
  const IconComponent = icon;
  return (
    <div className="card-surface flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF1EE] text-[#173F35]">
        <IconComponent className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[#18221F]">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#68736E]">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
