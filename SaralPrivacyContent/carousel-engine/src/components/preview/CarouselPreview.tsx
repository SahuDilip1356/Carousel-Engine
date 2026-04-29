'use client';

import { Slide } from '@/lib/slides/types';
import { SlideCard } from './SlideCard';

interface CarouselPreviewProps {
  slides: Slide[];
  onSlideUpdate?: (index: number, updatedSlide: Slide) => void;
  isEditable?: boolean;
}

export function CarouselPreview({ slides, onSlideUpdate, isEditable = true }: CarouselPreviewProps) {
  if (slides.length === 0) {
    return <EmptyPreview />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#121A2E]">
          8-Slide Carousel
        </h2>
        <span className="text-sm text-[#94A3B8]">
          {slides.length} slides generated
        </span>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {slides.map((slide, index) => (
          <SlideCard
            key={slide.slideNumber}
            slide={slide}
            index={index}
            onUpdate={isEditable ? (updated) => onSlideUpdate?.(index, updated) : undefined}
          />
        ))}
      </div>
    </div>
  );
}

function EmptyPreview() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 bg-[#F7F9FC] rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-[#334155] mb-2">
        Ready to create your carousel?
      </h3>
      <p className="text-sm text-[#94A3B8] max-w-xs">
        Enter a topic on the left to generate an 8-slide SaralPrivacy carousel
      </p>
    </div>
  );
}
