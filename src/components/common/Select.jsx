import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/validators';

export const Select = forwardRef(function Select(
  { label, error, hint, options = [], placeholder, className = '', id, required, children, ...props },
  ref,
) {
  const generatedId = useId();
  const fieldId = id || generatedId;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={fieldId}
          className="mb-1.5 block text-sm font-medium text-[#18221F]"
        >
          {label}
          {required && <span className="ml-1 text-[#C24141]">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={Boolean(error)}
          className={cn(
            'h-11 w-full appearance-none rounded-xl border bg-white pl-3.5 pr-9 text-sm text-[#18221F] transition-colors focus:border-[#173F35] focus:outline-none focus:ring-2 focus:ring-[#173F35]/15 disabled:bg-[#F3F5F3]',
            error ? 'border-[#C24141]' : 'border-[#E5E9E6]',
            className,
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {children ||
            options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68736E]"
          aria-hidden="true"
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-[#C24141]">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-[#68736E]">{hint}</p>
      ) : null}
    </div>
  );
});
