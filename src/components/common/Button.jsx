import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/validators';

const VARIANTS = {
  primary:
    'bg-[#173F35] text-white hover:bg-[#102F28] border border-transparent shadow-sm',
  secondary:
    'bg-white text-[#18221F] hover:bg-[#F1F4F2] border border-[#E5E9E6]',
  ghost:
    'bg-transparent text-[#18221F] hover:bg-[#ECEFED] border border-transparent',
  accent:
    'bg-[#C7A66A] text-[#18221F] hover:bg-[#B39256] border border-transparent shadow-sm font-semibold',
  danger:
    'bg-[#C24141] text-white hover:bg-[#A63535] border border-transparent shadow-sm',
  dangerOutline:
    'bg-white text-[#C24141] hover:bg-[#FCECEC] border border-[#F0C7C7]',
};

const SIZES = {
  sm: 'h-9 px-3.5 text-sm rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
  icon: 'h-10 w-10 rounded-xl justify-center',
};

export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
