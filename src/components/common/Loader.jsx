import { Loader2 } from 'lucide-react';

export function Loader({ label = 'Loading...', fullScreen = false }) {
  return (
    <div
      className={
        fullScreen
          ? 'flex min-h-screen w-full flex-col items-center justify-center bg-[#F7F8F6] px-4'
          : 'flex w-full flex-col items-center justify-center py-16 px-4'
      }
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#173F35]" />
      <p className="mt-3 text-sm font-medium text-[#68736E]">{label}</p>
    </div>
  );
}

export function PropertyCardSkeleton() {
  return (
    <div className="card-surface overflow-hidden">
      <div className="aspect-[4/3] w-full skeleton" />
      <div className="space-y-3 p-5">
        <div className="flex justify-between gap-4">
          <div className="h-5 w-24 rounded-md skeleton" />
          <div className="h-5 w-16 rounded-md skeleton" />
        </div>
        <div className="h-5 w-4/5 rounded-md skeleton" />
        <div className="h-4 w-3/5 rounded-md skeleton" />
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E5E9E6] pt-4">
          <div className="h-4 rounded skeleton" />
          <div className="h-4 rounded skeleton" />
          <div className="h-4 rounded skeleton" />
        </div>
      </div>
    </div>
  );
}
