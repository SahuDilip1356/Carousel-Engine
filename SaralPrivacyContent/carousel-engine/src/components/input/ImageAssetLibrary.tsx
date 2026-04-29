'use client';

import { useState, useCallback } from 'react';
import { ImageAsset, SlideImageMatch, matchImagesToSlides, analyzeImageAsset, addImageAsset, loadImageAssets } from '@/lib/ai/image-asset-library';
import { Slide } from '@/lib/slides/types';
import { generateImageAnalysisPrompt } from '@/lib/ai/image-asset-library';

interface ImageAssetLibraryProps {
  slides: Slide[];
  onMatchesFound: (matches: SlideImageMatch[]) => void;
}

export function ImageAssetLibrary({ slides, onMatchesFound }: ImageAssetLibraryProps) {
  const [assets, setAssets] = useState<ImageAsset[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matches, setMatches] = useState<SlideImageMatch[]>([]);
  const [dragActive, setDragActive] = useState(false);

  // Load assets on mount
  useState(() => {
    const loaded = loadImageAssets();
    setAssets(loaded);
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    await processFiles(files);
  }, []);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      await processFiles(e.target.files);
    }
  };

  const processFiles = async (files: FileList) => {
    const imageFiles = Array.from(files).filter(file => 
      file.type.startsWith('image/')
    );

    if (imageFiles.length === 0) return;

    setIsAnalyzing(true);

    // In a real implementation, we would:
    // 1. Upload files to storage (S3, etc.)
    // 2. Send to AI for analysis (Claude/GPT-4V)
    // 3. Get back descriptions and energy profiles

    // For MVP, we'll simulate with placeholder logic
    for (const file of imageFiles) {
      // Simulate upload
      const mockUrl = URL.createObjectURL(file);
      
      // Simulate AI analysis
      const mockDescription = `Professional image showing ${file.name.includes('office') ? 'office setting' : 'business context'}. Modern aesthetic with natural lighting suitable for carousel use.`;
      
      const assetData = await analyzeImageAsset(file, mockDescription);
      
      const newAsset: ImageAsset = {
        id: `asset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        url: mockUrl,
        uploadDate: new Date().toISOString(),
        ...assetData,
      };

      addImageAsset(newAsset);
      setAssets(prev => [...prev, newAsset]);
    }

    setIsAnalyzing(false);
  };

  const handleMatchImages = () => {
    if (assets.length === 0 || slides.length === 0) return;

    const newMatches = matchImagesToSlides(slides, assets);
    setMatches(newMatches);
    onMatchesFound(newMatches);
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'high-energy': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'calm': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#334155]">Image Asset Library</h3>
          <p className="text-xs text-[#94A3B8]">
            Upload brand images for AI matching ({assets.length} assets)
          </p>
        </div>
        {assets.length > 0 && slides.length > 0 && (
          <button
            onClick={handleMatchImages}
            className="px-3 py-1.5 bg-[#121A2E] text-white text-sm rounded-lg font-medium hover:bg-[#1e2a4a] transition-colors"
          >
            Match to Slides
          </button>
        )}
      </div>

      {/* Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-xl p-6 text-center transition-colors
          ${dragActive 
            ? 'border-[#35B6AE] bg-[#F0FDFA]' 
            : 'border-[#E5E7EB] hover:border-[#94A3B8] bg-[#F7F9FC]'
          }
        `}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer block">
          <div className="w-10 h-10 mx-auto mb-2 bg-[#E5E7EB] rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-[#94A3B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm text-[#334155] font-medium">
            Drop images here or click to upload
          </p>
          <p className="text-xs text-[#94A3B8] mt-1">
            Recommended: 20-30 images for variety
          </p>
        </label>
      </div>

      {/* Analyzing State */}
      {isAnalyzing && (
        <div className="p-4 bg-[#F7F9FC] rounded-lg">
          <div className="flex items-center gap-2 text-sm text-[#334155]">
            <svg className="animate-spin h-4 w-4 text-[#35B6AE]" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Analyzing images with AI...
          </div>
        </div>
      )}

      {/* Asset Grid */}
      {assets.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {assets.map((asset) => (
            <div 
              key={asset.id}
              className="relative aspect-square rounded-lg overflow-hidden border border-[#E5E7EB] group"
            >
              <img 
                src={asset.url} 
                alt={asset.description}
                className="w-full h-full object-cover"
              />
              <div className={`
                absolute top-1 left-1 px-1.5 py-0.5 text-[10px] font-medium rounded border
                ${getMoodColor(asset.mood)}
              `}>
                {asset.mood.replace('-', ' ')}
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white text-xs text-center p-2 line-clamp-3">
                  {asset.description}
                </p>
              </div>
              {asset.usageCount > 0 && (
                <div className="absolute bottom-1 right-1 w-5 h-5 bg-[#07B981] text-white text-[10px] rounded-full flex items-center justify-center">
                  {asset.usageCount}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Match Results */}
      {matches.length > 0 && (
        <div className="p-4 bg-[#F0FDFA] rounded-lg border border-[#35B6AE]/20">
          <h4 className="text-sm font-semibold text-[#334155] mb-2">
            AI Matched Images ({matches.length} slides)
          </h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {matches.map((match) => (
              <div 
                key={match.slideNumber}
                className="flex items-center gap-2 text-xs"
              >
                <span className="w-5 h-5 rounded-full bg-[#121A2E] text-white flex items-center justify-center font-medium">
                  {match.slideNumber}
                </span>
                <span className="text-[#334155] capitalize">
                  {match.slideRole.replace(/_/g, ' ')}
                </span>
                <span className="text-[#94A3B8]">→</span>
                <div className="w-8 h-8 rounded overflow-hidden">
                  <img 
                    src={match.matchedAsset.url} 
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[#07B981] font-medium">
                  {match.confidence}% match
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-xs text-amber-800">
          <span className="font-semibold">💡 Pro tip:</span> Batch upload 20-30 images with variety 
          (high energy, calm, professional). The AI will match them to slides based on narrative energy.
        </p>
      </div>
    </div>
  );
}
