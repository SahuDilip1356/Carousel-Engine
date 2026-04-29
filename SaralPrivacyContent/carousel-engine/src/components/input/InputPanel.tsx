'use client';

import { useState } from 'react';
import { InputType } from '@/lib/slides/types';
import { TopicInput } from './TopicInput';
import { UrlInput } from './UrlInput';
import { BothInputs } from './BothInputs';
import { InputMethodTabs } from './InputMethodTabs';

interface InputPanelProps {
  onGenerate: (inputType: InputType, data: { textInput?: string; urlInput?: string }) => void;
  isGenerating: boolean;
}

export function InputPanel({ onGenerate, isGenerating }: InputPanelProps) {
  const [activeTab, setActiveTab] = useState<InputType>('text');
  const [textInput, setTextInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [bothText, setBothText] = useState('');
  const [bothUrl, setBothUrl] = useState('');
  const [scrapedPreview, setScrapedPreview] = useState('');

  const handleGenerate = () => {
    switch (activeTab) {
      case 'text':
        if (textInput.trim().length >= 20) {
          onGenerate('text', { textInput: textInput.trim() });
        }
        break;
      case 'url':
        if (urlInput.trim()) {
          onGenerate('url', { urlInput: urlInput.trim() });
        }
        break;
      case 'both':
        if (bothText.trim().length >= 20 && bothUrl.trim()) {
          onGenerate('both', { 
            textInput: bothText.trim(), 
            urlInput: bothUrl.trim() 
          });
        }
        break;
    }
  };

  const isValid = () => {
    switch (activeTab) {
      case 'text':
        return textInput.trim().length >= 20;
      case 'url':
        return urlInput.trim().length > 0;
      case 'both':
        return bothText.trim().length >= 20 && bothUrl.trim().length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-[#121A2E] mb-2">
          What are we covering?
        </h2>
        <p className="text-sm text-[#94A3B8]">
          Enter a topic, paste a URL, or both for context
        </p>
      </div>

      <InputMethodTabs activeTab={activeTab} onChange={setActiveTab} />

      <div className="mt-6">
        {activeTab === 'text' && (
          <TopicInput 
            value={textInput} 
            onChange={setTextInput}
            placeholder="Describe the privacy topic or paste briefing notes..."
          />
        )}

        {activeTab === 'url' && (
          <UrlInput 
            url={urlInput}
            onUrlChange={setUrlInput}
            scrapedPreview={scrapedPreview}
            onScraped={setScrapedPreview}
          />
        )}

        {activeTab === 'both' && (
          <BothInputs 
            textValue={bothText}
            urlValue={bothUrl}
            onTextChange={setBothText}
            onUrlChange={setBothUrl}
            scrapedPreview={scrapedPreview}
            onScraped={setScrapedPreview}
          />
        )}
      </div>

      <button
        onClick={handleGenerate}
        disabled={!isValid() || isGenerating}
        className={`
          w-full py-4 px-6 rounded-xl font-semibold text-white
          transition-all duration-200
          ${isValid() && !isGenerating
            ? 'bg-[#121A2E] hover:bg-[#1e2a4a] shadow-lg hover:shadow-xl'
            : 'bg-[#94A3B8] cursor-not-allowed'
          }
        `}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating carousel...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Carousel
          </span>
        )}
      </button>
    </div>
  );
}
