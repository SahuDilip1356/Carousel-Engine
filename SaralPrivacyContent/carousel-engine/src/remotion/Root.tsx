import React from 'react';
import { Composition } from 'remotion';
import { ShowstopperCarousel } from './ShowstopperCarousel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SaralPrivacyCarousel"
        component={ShowstopperCarousel}
        durationInFrames={1200} // Total 40 seconds at 30fps (5 seconds per slide * 8 slides)
        fps={30}
        width={1080}
        height={1350} // LinkedIn / Instagram vertical aspect ratio (4:5)
        defaultProps={{
          slidePlan: null,
          audioUrl: "https://example.com/simulated-ambient-track.mp3",
          userImages: []
        }}
      />
    </>
  );
};
