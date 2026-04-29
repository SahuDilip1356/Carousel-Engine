'use client';

import { useState } from 'react';
import { Slide, ImagePrompt } from '@/lib/slides/types';
import { PngExportButton } from './PngExportButton';
import { PdfExportButton } from './PdfExportButton';
import { PromptExportButton } from './PromptExportButton';

interface ExportPanelProps {
  slides: Slide[];
  imagePrompts: ImagePrompt[];
  images?: string[]; // Generated image URLs
}

export function ExportPanel({ slides, imagePrompts, images }: ExportPanelProps) {
  const hasContent = slides.length > 0;

  if (!hasContent) {
    return <EmptyExport />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-[#121A2E] mb-2">
          Export Options
        </h2>
        <p className="text-sm text-[#94A3B8]">
          Download your carousel in multiple formats
        </p>
      </div>

      <div className="space-y-3">
        <PngExportButton slides={slides} images={images} />
        <PdfExportButton slides={slides} images={images} />
        <PromptExportButton imagePrompts={imagePrompts} />
      </div>

      <div className="p-4 bg-[#F7F9FC] rounded-xl">
        <h4 className="text-sm font-medium text-[#334155] mb-2">
          Image Status
        </h4>
        <div className="flex items-center gap-2">
          <div className={`
            w-2 h-2 rounded-full
            ${images && images.length === 8 ? 'bg-[#07B981]' : 'bg-[#E8AB42]'}
          `} />
          <span className="text-sm text-[#94A3B8]">
            {images && images.length === 8 
              ? 'All 8 images generated' 
              : `${images?.length || 0}/8 images (prompts ready for KEI AI)`}
          </span>
        </div>
      </div>
    </div>
  );
}

function EmptyExport() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 bg-[#F7F9FC] rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-[#334155] mb-2">
        Export Ready
      </h3>
      <p className="text-sm text-[#94A3B8] max-w-xs">
        Generate a carousel to access PNG, PDF, and image prompt exports
      </p>
    </div>
  );
}
