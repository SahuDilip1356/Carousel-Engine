export type AudioMood = 
  | 'corporate'
  | 'tech'
  | 'motivational'
  | 'happy'
  | 'energetic'
  | 'sentimental'
  | 'general';

export interface AudioTrack {
  id: string;
  filename: string;
  mood: AudioMood;
  name: string;
}

export const AVAILABLE_AUDIO_TRACKS: AudioTrack[] = [
  // Corporate Tracks
  { id: 'corp-1', filename: 'atlasaudio-corporate-corporate-music-507826.mp3', mood: 'corporate', name: 'Corporate Vibe 1' },
  { id: 'corp-2', filename: 'joyinsound-corporate-background-music-386031.mp3', mood: 'corporate', name: 'Corporate Background' },
  { id: 'corp-3', filename: 'joyinsound-inspiring-soft-corporate-background-music-391736.mp3', mood: 'corporate', name: 'Inspiring Soft Corporate' },
  { id: 'corp-4', filename: 'kornevmusic-upbeat-happy-corporate-487426.mp3', mood: 'corporate', name: 'Upbeat Happy Corporate' },
  { id: 'corp-5', filename: 'nikitakondrashev-corporate-509707.mp3', mood: 'corporate', name: 'Corporate Vibe 2' },
  { id: 'corp-6', filename: 'the_mountain-corporate-corporate-music-483810.mp3', mood: 'corporate', name: 'Corporate Mountain' },
  
  // Tech Tracks
  { id: 'tech-1', filename: 'eliveta-technology-474054.mp3', mood: 'tech', name: 'Pure Technology' },

  // Motivational & Inspiring
  { id: 'mot-1', filename: 'eliveta-motivation-474064.mp3', mood: 'motivational', name: 'Motivational' },

  // Happy & Upbeat
  { id: 'happy-1', filename: 'eliveta-happy-473961.mp3', mood: 'happy', name: 'Happy Day' },

  // Energetic / Dynamic
  { id: 'energy-1', filename: 'anomy5-phonk-phonk-music-467523.mp3', mood: 'energetic', name: 'Energetic Phonk' },
  { id: 'energy-2', filename: 'eliveta-sport-sport-music-472316.mp3', mood: 'energetic', name: 'Sport Energy' },
  { id: 'energy-3', filename: 'bombinsound-hip-hop-hip-hop-music-512487.mp3', mood: 'energetic', name: 'Hip Hop Drive' },

  // Sentimental
  { id: 'sent-1', filename: 'atlasaudio-sentimental-piano-512258.mp3', mood: 'sentimental', name: 'Sentimental Piano' },

  // General / Neutral
  { id: 'gen-1', filename: 'eliveta-background-music-491190.mp3', mood: 'general', name: 'Neutral Background' }
];

/**
 * Utility to get a random audio track by mood.
 * This can be used when the LLM predicts a mood based on the daily news/briefing.
 */
export function getRandomTrackByMood(mood: AudioMood): AudioTrack {
  const tracks = AVAILABLE_AUDIO_TRACKS.filter(t => t.mood === mood);
  if (tracks.length === 0) {
    // Fallback to a safe corporate or neutral track
    return AVAILABLE_AUDIO_TRACKS.find(t => t.id === 'corp-1') as AudioTrack;
  }
  const randomIndex = Math.floor(Math.random() * tracks.length);
  return tracks[randomIndex];
}
