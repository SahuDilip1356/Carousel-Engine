'use client';

import { useState } from 'react';
import { Slide } from '@/lib/slides/types';
import { BRAND_COLORS, SLIDE_BACKGROUNDS } from '@/lib/brand/constants';

interface SlideCardProps {
  slide: Slide;
  index: number;
  onUpdate?: (updatedSlide: Slide) => void;
}

export function SlideCard({ slide, index, onUpdate }: SlideCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedHeadline, setEditedHeadline] = useState(slide.headline);
  const [editedBody, setEditedBody] = useState(slide.bodyLines.join('\n'));

  const isDark = slide.backgroundStyle === 'trust_navy';
  const bgColor = isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.cloud50;
  const textColor = isDark ? BRAND_COLORS.white : BRAND_COLORS.slate700;

  const handleSave = () => {
    onUpdate?.({
      ...slide,
      headline: editedHeadline,
      bodyLines: editedBody.split('\n').filter(line => line.trim()),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedHeadline(slide.headline);
    setEditedBody(slide.bodyLines.join('\n'));
    setIsEditing(false);
  };

  return (
    <div 
      className="rounded-xl overflow-hidden shadow-sm border border-[#E5E7EB]"
      style={{ backgroundColor: bgColor }}
    >
      {/* Header */}
      <div className={`px-4 py-2 flex items-center justify-between ${isDark ? 'bg-black/20' : 'bg-white/50'}`}>
        <div className="flex items-center gap-2">
          <span 
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ 
              backgroundColor: isDark ? BRAND_COLORS.signalGold : BRAND_COLORS.verificationGreen,
              color: isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.white
            }}
          >
            {slide.slideNumber}
          </span>
          <span 
            className="text-xs uppercase tracking-wider font-medium"
            style={{ color: isDark ? BRAND_COLORS.white : BRAND_COLORS.slate700 }}
          >
            {slide.role.replace(/_/g, ' ')}
          </span>
        </div>
        
        {onUpdate && (
          <button
            onClick={() => isEditing ? handleCancel() : setIsEditing(true)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              isDark 
                ? 'text-white/70 hover:text-white hover:bg-white/10' 
                : 'text-[#94A3B8] hover:text-[#334155] hover:bg-[#E5E7EB]'
            }`}
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {isEditing ? (
          <div className="space-y-3">
            <input
              type="text"
              value={editedHeadline}
              onChange={(e) => setEditedHeadline(e.target.value)}
              className="w-full p-2 rounded border border-[#E5E7EB] text-sm font-semibold"
              style={{ color: BRAND_COLORS.slate700 }}
            />
            <textarea
              value={editedBody}
              onChange={(e) => setEditedBody(e.target.value)}
              rows={3}
              className="w-full p-2 rounded border border-[#E5E7EB] text-sm"
              style={{ color: BRAND_COLORS.slate700 }}
            />
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-3 py-1.5 bg-[#07B981] text-white text-sm rounded-lg font-medium"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1.5 bg-[#E5E7EB] text-[#334155] text-sm rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 
              className="text-lg font-bold mb-2"
              style={{ 
                color: textColor,
                fontFamily: '"Inter Display", sans-serif'
              }}
            >
              {slide.headline}
            </h3>
            
            {slide.bodyLines.length > 0 && (
              <div className="space-y-1">
                {slide.bodyLines.map((line, i) => (
                  <p 
                    key={i}
                    className="text-sm"
                    style={{ 
                      color: textColor,
                      opacity: isDark ? 0.9 : 0.8
                    }}
                  >
                    {line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') ? (
                      <span className="flex items-start gap-2">
                        <span 
                          className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                          style={{ 
                            backgroundColor: isDark ? BRAND_COLORS.signalGold : BRAND_COLORS.verificationGreen,
                            color: isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.white
                          }}
                        >
                          {line.charAt(0)}
                        </span>
                        <span>{line.slice(2).trim()}</span>
                      </span>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className={`px-4 py-2 text-xs ${isDark ? 'bg-black/10' : 'bg-[#F7F9FC]'}`}>
        <div className="flex items-center justify-between">
          <span style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#94A3B8' }}>
            {slide.backgroundStyle === 'trust_navy' ? '🔵 Trust Navy' : '⚪ Cloud 50'}
          </span>
          <span style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#94A3B8' }}>
            {slide.bodyLines.length} lines
          </span>
        </div>
      </div>
    </div>
  );
}
