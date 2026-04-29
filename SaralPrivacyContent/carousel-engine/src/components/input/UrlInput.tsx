'use client';

import { useState } from 'react';

interface UrlInputProps {
  url: string;
  onUrlChange: (url: string) => void;
  scrapedPreview: string;
  onScraped: (preview: string) => void;
}

export function UrlInput({ url, onUrlChange, scrapedPreview, onScraped }: UrlInputProps) {
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState('');

  const handleScrape = async () => {
    if (!url.trim()) return;
    
    setIsScraping(true);
    setError('');
    
    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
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
      <div>
        <label className="block text-sm font-medium text-[#334155] mb-2">
          Source URL
        </label>
        <div className="flex gap-2">
          <input
            type="url"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            placeholder="https://example.com/article"
            className={`
              flex-1 p-3 rounded-xl border-2
              focus:outline-none focus:ring-0 transition-colors
              ${isValidUrl(url) 
                ? 'border-[#07B981] bg-white' 
                : 'border-[#E5E7EB] focus:border-[#35B6AE] bg-white'
              }
            `}
          />
          <button
            onClick={handleScrape}
            disabled={!isValidUrl(url) || isScraping}
            className={`
              px-4 py-3 rounded-xl font-medium
              transition-all duration-200
              ${isValidUrl(url) && !isScraping
                ? 'bg-[#121A2E] text-white hover:bg-[#1e2a4a]'
                : 'bg-[#E5E7EB] text-[#94A3B8] cursor-not-allowed'
              }
            `}
          >
            {isScraping ? '...' : 'Preview'}
          </button>
        </div>
        {error && (
          <p className="text-sm text-red-500 mt-2">{error}</p>
        )}
      </div>

      {scrapedPreview && (
        <div className="p-4 bg-[#F7F9FC] rounded-xl">
          <h4 className="text-sm font-medium text-[#334155] mb-2">
            Preview of extracted content:
          </h4>
          <p className="text-sm text-[#94A3B8] line-clamp-4">
            {scrapedPreview}
          </p>
        </div>
      )}
    </div>
  );
}
