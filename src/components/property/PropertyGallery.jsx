import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/validators';

export function PropertyGallery({ images = [], title = 'Property' }) {
  const sorted = [...images].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const list =
    sorted.length > 0
      ? sorted
      : [{ url: '/images/properties/hero-residence.jpg', alt: title }];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = list[activeIndex] || list[0];

  function showPrev() {
    setActiveIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  }

  function showNext() {
    setActiveIndex((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5E9E6] bg-[#ECEFED]">
        <img
          src={current.url}
          alt={current.alt || `${title} photo ${activeIndex + 1}`}
          className="h-full w-full object-cover"
        />

        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#18221F] shadow-md backdrop-blur-sm transition-colors hover:bg-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#18221F] shadow-md backdrop-blur-sm transition-colors hover:bg-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-[#122620]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {activeIndex + 1} / {list.length}
            </span>
          </>
        )}
      </div>

      {list.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 scroll-thin">
          {list.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={cn(
                'relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer',
                idx === activeIndex
                  ? 'border-[#173F35] opacity-100'
                  : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <img
                src={img.url}
                alt={img.alt || `Thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
