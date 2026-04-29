import React from 'react';
import { AbsoluteFill, Sequence, Audio, useVideoConfig } from 'remotion';
import { DarkHookSlide, LightExplainerSlide } from './SlideTemplates';

export const ShowstopperCarousel: React.FC<{ slidePlan: any, audioUrl: string, userImages: string[] }> = ({ slidePlan, audioUrl, userImages }) => {
  const { fps } = useVideoConfig();
  
  // 5 seconds per slide
  const slideDurationInFrames = 5 * fps; 

  // In development/dry-run mode, we use mock slides if no slidePlan is passed
  const slides = slidePlan?.slides || [
    { role: 'hook', headline: "Your consent checkbox is weaker than you think.", background_style: "trust_navy" },
    { role: 'why_it_matters', headline: "If you collect a phone number, this law applies to you.", background_style: "cloud_50" }
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#F7F9FC' }}>
      {/* 1. Global Audio Track */}
      {audioUrl && <Audio src={audioUrl} volume={0.8} />}

      {/* 2. Sequence through the 8 slides */}
      {slides.map((slide: any, index: number) => {
        // Map the user uploaded images sequentially
        const bgImage = userImages[index % userImages.length] || ''; 
        
        return (
          <Sequence 
            key={index} 
            from={index * slideDurationInFrames} 
            durationInFrames={slideDurationInFrames}
          >
            {slide.background_style === 'trust_navy' ? (
              <DarkHookSlide slide={slide} bgImage={bgImage} />
            ) : (
              <LightExplainerSlide slide={slide} bgImage={bgImage} />
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
