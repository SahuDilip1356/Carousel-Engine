'use client';

import { useState } from 'react';

interface BothInputsProps {
  textValue: string;
  urlValue: string;
  onTextChange: (value: string) => void;
  onUrlChange: (value: string) => void;
  scrapedPreview: string;
  onScraped: (preview: string) => void;
}

export function BothInputs({ 
  textValue, 
  urlValue, 
  onTextChange, 
  onUrlChange,
  scrapedPreview,
  onScraped
}: BothInputsProps) {
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState('');

  const handleScrape = async () => {
    if (!urlValue.trim()) return;
    
    setIsScraping(true);
    setError('');
    
    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlValue.trim() }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        onScraped(data.data.content.slice(0, 500) + '...');
      } else {
        setError(data.error || 'Failed to scrape URL');
      }
    } catch (err) {
      setError('Network error while scraping');
    } finally {
      setIsScraping(false);
    }
  };

  const isValidUrl = (str: string) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="space-y-4">
      {/* URL Section */}
      <div>
        <label className="block text-sm font-medium text-[#334155] mb-2">
          Source URL
        </label>
        <div className="flex gap-2">
          <input
            type="url"
            value={urlValue}
            onChange={(e) => onUrlChange(e.target.value)}
            placeholder="https://example.com/article"
            className={`
              flex-1 p-3 rounded-xl border-2
              focus:outline-none focus:ring-0 transition-colors
              ${isValidUrl(urlValue) 
                ? 'border-[#07B981] bg-white' 
                : 'border-[#E5E7EB] focus:border-[#35B6AE] bg-white'
              }
            `}
          />
          <button
            onClick={handleScrape}
            disabled={!isValidUrl(urlValue) || isScraping}
            className={`
              px-4 py-3 rounded-xl font-medium
              transition-all duration-200
              ${isValidUrl(urlValue) && !isScraping
                ? 'bg-[#121A2E] text-white hover:bg-[#1e2a4a]'
                : 'bg-[#E5E7EB] text-[#94A3B8] cursor-not-allowed'
              }
            `}
          >
            {isScraping ? '...' : 'Preview'}
          </button>
        </div>
        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
      </div>

      {scrapedPreview && (
        <div className="p-3 bg-[#F7F9FC] rounded-lg">
          <p className="text-xs text-[#94A3B8]">
            <span className="font-medium text-[#334155]">Extracted: </span>
            {scrapedPreview.slice(0, 200)}...
          </p>
        </div>
      )}

      {/* Text Section */}
      <div>
        <label className="block text-sm font-medium text-[#334155] mb-2">
          Additional Context <span className="text-[#94A3B8] font-normal">(optional)</span>
        </label>
        <textarea
          value={textValue}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Add context not covered in the article..."
          rows={5}
          className="w-full p-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#35B6AE] bg-white resize-none focus:outline-none"
        />
        <div className="flex justify-between text-sm mt-1">
          <span className="text-[#94A3B8]">Optional additional notes</span>
          <span className="text-[#94A3B8]">{textValue.length} chars</span>
        </div>
      </div>
    </div>
  );
}
