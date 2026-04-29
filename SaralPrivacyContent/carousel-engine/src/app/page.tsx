'use client';

import { useState } from 'react';
import { InputPanel } from '@/components/input/InputPanel';
import { ImageAssetLibrary } from '@/components/input/ImageAssetLibrary';
import { CarouselPreview } from '@/components/preview/CarouselPreview';
import { QualityDashboard } from '@/components/quality/QualityDashboard';
import { ExportPanel } from '@/components/export/ExportPanel';
import { Slide, ImagePrompt, CarouselResponse, BrandComplianceReport, InputType, SlideImageMatch } from '@/lib/slides/types';
import { BRAND_COLORS } from '@/lib/brand/constants';
import { buildEnhancedImagePrompt } from '@/lib/ai/enhanced-prompts';

export default function Home() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [imagePrompts, setImagePrompts] = useState<ImagePrompt[]>([]);
  const [compliance, setCompliance] = useState<BrandComplianceReport | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStage, setCurrentStage] = useState<'input' | 'generating' | 'review' | 'enhance' | 'export'>('input');
  const [imageMatches, setImageMatches] = useState<SlideImageMatch[]>([]);
  const [showImageLibrary, setShowImageLibrary] = useState(false);

  const handleGenerate = async (inputType: InputType, data: { textInput?: string; urlInput?: string }) => {
    setIsGenerating(true);
    setError(null);
    setCurrentStage('generating');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputType,
          textInput: data.textInput,
          urlInput: data.urlInput,
        }),
      });
      
      const result: CarouselResponse | { success: false; error: string } = await response.json();
      
      if ('success' in result && !result.success) {
        throw new Error('error' in result ? result.error : 'Generation failed');
      }
      
      const carousel = result as CarouselResponse;
      setSlides(carousel.slides);
      setImagePrompts(carousel.imagePrompts);
      setCompliance(carousel.compliance);
      setCurrentStage('review');
      
    } catch (err) {
      console.error('Generation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate carousel');
      setCurrentStage('input');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSlideUpdate = async (index: number, updatedSlide: Slide) => {
    const newSlides = [...slides];
    newSlides[index] = updatedSlide;
    setSlides(newSlides);
    
    // Re-validate compliance
    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides: newSlides }),
      });
      
      const result = await response.json();
      if (result.success) {
        setCompliance(result.data.compliance);
      }
    } catch (err) {
      console.error('Validation error:', err);
    }
  };

  const handleImageMatches = (matches: SlideImageMatch[]) => {
    setImageMatches(matches);
    
    // Update image prompts with matched images
    const updatedPrompts = imagePrompts.map((prompt, index) => {
      const match = matches.find(m => m.slideNumber === index + 1);
      if (match) {
        return {
          ...prompt,
          prompt: buildEnhancedImagePrompt(
            slides[index],
            { url: match.matchedAsset.url, mood: match.matchedAsset.mood, description: match.matchedAsset.description }
          ),
        };
      }
      return prompt;
    });
    
    setImagePrompts(updatedPrompts);
  };

  const getStageLabel = () => {
    switch (currentStage) {
      case 'input': return 'Create';
      case 'generating': return 'Generating...';
      case 'review': return 'Review';
      case 'enhance': return 'Enhance';
      case 'export': return 'Export';
      default: return 'Create';
    }
  };

  return (
    <main 
      className="min-h-screen"
      style={{ backgroundColor: BRAND_COLORS.cloud50 }}
    >
      {/* Header */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white"
                style={{ backgroundColor: BRAND_COLORS.trustNavy }}
              >
                SP
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#121A2E]">
                  SaralPrivacy Carousel Engine
                </h1>
                <p className="text-sm text-[#94A3B8]">
                  Professional 8-slide carousel generator
                </p>
              </div>
            </div>
            
            {/* Stage Indicator */}
            <div className="flex items-center gap-2">
              {['input', 'generating', 'review', 'enhance', 'export'].map((stage, i) => (
                <div key={stage} className="flex items-center">
                  <div className={`
                    w-3 h-3 rounded-full
                    ${currentStage === stage ? 'bg-[#07B981]' : 
                      ['generating', 'review', 'enhance', 'export'].indexOf(currentStage) > i ? 'bg-[#07B981]' : 'bg-[#E5E7EB]'}
                  `} />
                  {i < 4 && (
                    <div className="w-4 h-0.5 bg-[#E5E7EB] mx-1" />
                  )}
                </div>
              ))}
              <span className="ml-3 text-sm font-medium text-[#334155]">
                {getStageLabel()}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <p className="font-medium">Error: {error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-2 text-sm underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel: Input */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6">
            <InputPanel 
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
            
            {/* Toggle Image Library */}
            {currentStage === 'review' && (
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <button
                  onClick={() => setShowImageLibrary(!showImageLibrary)}
                  className="w-full py-2 px-4 bg-[#F7F9FC] text-[#334155] rounded-lg text-sm font-medium hover:bg-[#E5E7EB] transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {showImageLibrary ? 'Hide' : 'Add'} Brand Images
                </button>
                
                {showImageLibrary && (
                  <div className="mt-4">
                    <ImageAssetLibrary 
                      slides={slides}
                      onMatchesFound={handleImageMatches}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Middle Panel: Preview */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6 min-h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#121A2E]">Carousel Preview</h2>
              {imageMatches.length > 0 && (
                <span className="text-xs px-2 py-1 bg-[#F0FDFA] text-[#07B981] rounded-full">
                  {imageMatches.length} images matched
                </span>
              )}
            </div>
            <CarouselPreview 
              slides={slides}
              onSlideUpdate={handleSlideUpdate}
              isEditable={currentStage === 'review'}
            />
          </div>

          {/* Right Panel: Quality & Export */}
          <div className="space-y-6">
            {/* Quality Dashboard */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6">
              <QualityDashboard compliance={compliance} />
            </div>

            {/* Export Panel */}
            {currentStage === 'review' && compliance?.passed && (
              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6">
                <ExportPanel 
                  slides={slides}
                  imagePrompts={imagePrompts}
                />
              </div>
            )}

            {/* Approval Workflow Hint */}
            {currentStage === 'review' && compliance && !compliance.passed && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="text-sm text-amber-800 font-medium">
                  ⚠️ Brand score below 85
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  Fix the issues above before exporting to maintain brand consistency.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Image Match Preview */}
        {imageMatches.length > 0 && (
          <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
            <h3 className="text-lg font-semibold text-[#121A2E] mb-4">
              AI-Matched Images to Slides
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {imageMatches.map((match) => (
                <div key={match.slideNumber} className="space-y-2">
                  <div className="aspect-[4/5] rounded-lg overflow-hidden border border-[#E5E7EB] relative">
                    <img 
                      src={match.matchedAsset.url}
                      alt={`Slide ${match.slideNumber}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-[#121A2E] text-white text-xs flex items-center justify-center font-bold">
                      {match.slideNumber}
                    </div>
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-[#07B981] text-white text-[10px] rounded">
                      {match.confidence}%
                    </div>
                  </div>
                  <p className="text-xs text-[#334155] capitalize text-center">
                    {match.slideRole.replace(/_/g, ' ')}
                  </p>
                  <p className="text-[10px] text-[#94A3B8] text-center line-clamp-2">
                    {match.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] mt-12">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-[#94A3B8] text-center">
            SaralPrivacy Carousel Engine v1.0 • Built with precision for Indian businesses
          </p>
        </div>
      </footer>
    </main>
  );
}
