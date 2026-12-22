import { forwardRef, useId } from 'react';
import { cn } from '../../utils/validators';

export const Input = forwardRef(function Input(
  { label, error, hint, className = '', id, required, ...props },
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
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(
          'h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#18221F] placeholder:text-[#8A948F] transition-colors focus:border-[#173F35] focus:outline-none focus:ring-2 focus:ring-[#173F35]/15 disabled:bg-[#F3F5F3] disabled:cursor-not-allowed',
          error ? 'border-[#C24141] focus:border-[#C24141] focus:ring-[#C24141]/15' : 'border-[#E5E9E6]',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-[#C24141]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-[#68736E]">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, error, hint, className = '', id, required, rows = 4, ...props },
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
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#18221F] placeholder:text-[#8A948F] transition-colors focus:border-[#173F35] focus:outline-none focus:ring-2 focus:ring-[#173F35]/15 disabled:bg-[#F3F5F3] disabled:cursor-not-allowed',
          error ? 'border-[#C24141] focus:border-[#C24141] focus:ring-[#C24141]/15' : 'border-[#E5E9E6]',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-[#C24141]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-xs text-[#68736E]">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
