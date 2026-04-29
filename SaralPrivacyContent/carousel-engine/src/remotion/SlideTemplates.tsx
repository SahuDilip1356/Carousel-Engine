import React from 'react';
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import { BRAND_COLORS, TYPOGRAPHY } from '../lib/BrandConstants';

// Template for Slides 1, 7, and 8 (Decisive Dark Surfaces)
export const DarkHookSlide: React.FC<{ slide: any, bgImage: string }> = ({ slide, bgImage }) => {
  const frame = useCurrentFrame();
  // Ken Burns subtle zoom effect
  const scale = interpolate(frame, [0, 150], [1, 1.05], { extrapolateRight: 'clamp' }); 

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.trustNavy }}>
      {/* Image with Trust Navy Overlay (per Brand Rules §05) */}
      {bgImage && (
         <AbsoluteFill>
            <Img 
               src={bgImage} 
               style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` }} 
            />
            <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.trustNavy, opacity: 0.75 }} />
         </AbsoluteFill>
      )}
      
      {/* Content Safe Zone Grid */}
      <div style={{ padding: '80px 100px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'flex-start', paddingTop: '30%' }}>
         {slide.role === 'hook' && (
           <span style={{ color: BRAND_COLORS.signalGold, fontSize: '24px', fontWeight: 'bold', fontFamily: TYPOGRAPHY.bodyFont, marginBottom: '20px', textTransform: 'uppercase' }}>
             The Mistake
           </span>
         )}
         
         <h1 style={{ fontFamily: TYPOGRAPHY.headlineFont, fontSize: '72px', fontWeight: 700, color: BRAND_COLORS.white, lineHeight: '1.1' }}>
            {slide.headline}
         </h1>
         
         {slide.body_lines && slide.body_lines.length > 0 && (
           <div style={{ marginTop: '40px' }}>
             {slide.body_lines.map((line: string, i: number) => (
               <p key={i} style={{ fontFamily: TYPOGRAPHY.bodyFont, fontSize: '32px', color: BRAND_COLORS.white, opacity: 0.9, marginBottom: '16px' }}>
                 {line}
               </p>
             ))}
           </div>
         )}
      </div>
    </AbsoluteFill>
  );
};

// Template for Slides 2-6 (Light Explainer Surfaces)
export const LightExplainerSlide: React.FC<{ slide: any, bgImage: string }> = ({ slide, bgImage }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.cloud50 }}>
      {/* In light slides, images typically sit in a split screen or frame, not full-bleed, to keep text Slate 700 */}
      <div style={{ display: 'flex', height: '100%', width: '100%', flexDirection: 'column' }}>
        
        <div style={{ padding: '80px 100px', flex: 1 }}>
           <h2 style={{ fontFamily: TYPOGRAPHY.headlineFont, fontSize: '56px', fontWeight: 700, color: BRAND_COLORS.trustNavy, marginBottom: '40px' }}>
              {slide.headline}
           </h2>
           
           {slide.body_lines && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                 {slide.body_lines.map((line: string, i: number) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                       <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: BRAND_COLORS.verificationGreen, marginRight: '24px' }} />
                       <p style={{ fontFamily: TYPOGRAPHY.bodyFont, fontSize: '32px', color: BRAND_COLORS.slate700, margin: 0 }}>
                         {line}
                       </p>
                    </div>
                 ))}
              </div>
           )}
        </div>

        {/* Optional Visual Example Area */}
        {bgImage && (
          <div style={{ flex: 1, padding: '0 100px 80px 100px' }}>
             <div style={{ width: '100%', height: '100%', borderRadius: '24px', overflow: 'hidden', border: `2px solid ${BRAND_COLORS.assuranceTeal}` }}>
               <Img src={bgImage} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             </div>
          </div>
        )}

      </div>
    </AbsoluteFill>
  );
};
