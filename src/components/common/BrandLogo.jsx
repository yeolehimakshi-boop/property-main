import { cn } from '../../utils/validators';

export function BrandLogo({ inverted = false, className = '' }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-xl transition-colors',
          inverted ? 'bg-white text-[#173F35]' : 'bg-[#173F35] text-white',
        )}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M6.5 15.5L16 7.5L25.5 15.5V24.5C25.5 25.05 25.05 25.5 24.5 25.5H7.5C6.95 25.5 6.5 25.05 6.5 24.5V15.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 25.5V18.5H19.5V25.5"
            stroke="#C7A66A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          'font-display text-lg font-bold tracking-tight',
          inverted ? 'text-white' : 'text-[#18221F]',
        )}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Estate<span className={inverted ? 'text-[#DFC48E]' : 'text-[#173F35]'}>Pro</span>
      </span>
    </span>
  );
}
