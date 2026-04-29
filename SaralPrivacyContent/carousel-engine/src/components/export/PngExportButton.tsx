'use client';

import { useState } from 'react';
import { Slide } from '@/lib/slides/types';

interface PngExportButtonProps {
  slides: Slide[];
  images?: string[];
}

export function PngExportButton({ slides, images }: PngExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleExport = async () => {
    if (slides.length === 0) return;
    
    setIsExporting(true);
    setProgress(0);
    
    try {
      const response = await fetch('/api/export/png', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides, images }),
      });
      
      if (!response.ok) {
        throw new Error('Export failed');
      }
      
      // Download ZIP file
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `saralprivacy-carousel-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
    } catch (error) {
      console.error('Export error:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
      setProgress(0);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting || slides.length === 0}
      className={`
        w-full p-4 rounded-xl border-2 transition-all duration-200
        flex items-center gap-3
        ${isExporting || slides.length === 0
          ? 'border-[#E5E7EB] bg-[#F7F9FC] cursor-not-allowed'
          : 'border-[#121A2E] bg-white hover:bg-[#F7F9FC]'
        }
      `}
    >
      <div className={`
        w-10 h-10 rounded-lg flex items-center justify-center
        ${isExporting ? 'bg-[#E5E7EB]' : 'bg-[#121A2E]'}
      `}>
        {isExporting ? (
          <svg className="animate-spin w-5 h-5 text-[#94A3B8]" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )}
      </div>
      
      <div className="flex-1 text-left">
        <div className="font-semibold text-[#121A2E]">
          {isExporting ? 'Exporting PNGs...' : 'PNG Sequence'}
        </div>
        <div className="text-sm text-[#94A3B8]">
          8 individual slide images (ZIP)
        </div>
      </div>
      
      {!isExporting && (
        <svg className="w-5 h-5 text-[#94A3B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      )}
    </button>
  );
}
