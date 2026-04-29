'use client';

import { useState } from 'react';
import { ImagePrompt } from '@/lib/slides/types';
import { formatPromptsForDisplay } from '@/lib/ai/kei-image-prompts';

interface PromptExportButtonProps {
  imagePrompts: ImagePrompt[];
}

export function PromptExportButton({ imagePrompts }: PromptExportButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (imagePrompts.length === 0) return;
    
    const formatted = formatPromptsForDisplay(imagePrompts);
    
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleDownload = () => {
    if (imagePrompts.length === 0) return;
    
    const formatted = formatPromptsForDisplay(imagePrompts);
    const blob = new Blob([formatted], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kei-image-prompts-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const hasPrompts = imagePrompts.length > 0;

  return (
    <div className={`
      w-full p-4 rounded-xl border-2
      ${hasPrompts ? 'border-[#E8AB42] bg-white' : 'border-[#E5E7EB] bg-[#F7F9FC]'}
    `}>
      <div className="flex items-center gap-3 mb-3">
        <div className={`
          w-10 h-10 rounded-lg flex items-center justify-center
          ${hasPrompts ? 'bg-[#E8AB42]' : 'bg-[#E5E7EB]'}
        `}>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        
        <div className="flex-1">
          <div className="font-semibold text-[#121A2E]">Image Prompts</div>
          <div className="text-sm text-[#94A3B8]">
            {hasPrompts ? `${imagePrompts.length} prompts for KEI AI` : 'Ready to generate'}
          </div>
        </div>
      </div>

      {hasPrompts && (
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-2 px-3 rounded-lg bg-[#FEF3C7] text-[#92400E] text-sm font-medium hover:bg-[#FDE68A] transition-colors"
          >
            {copied ? '✓ Copied!' : 'Copy All'}
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 py-2 px-3 rounded-lg bg-[#FEF3C7] text-[#92400E] text-sm font-medium hover:bg-[#FDE68A] transition-colors"
          >
            Download .txt
          </button>
        </div>
      )}
    </div>
  );
}
