/**
 * Image Asset Library System
 * Allows users to upload brand images and AI matches them to slides
 * Based on video insight: "matching your visual energy to your narrative energy"
 */

import { Slide, SlideRole } from '@/lib/slides/types';
import { NARRATIVE_ENERGY } from './enhanced-prompts';

export interface ImageAsset {
  id: string;
  url: string;
  fileName: string;
  uploadDate: string;
  mood: 'high-energy' | 'medium' | 'calm';
  description: string;
  tags: string[];
  energyProfile: {
    tension: number;      // 0-100
    clarity: number;      // 0-100
    authority: number;    // 0-100
    warmth: number;       // 0-100
  };
  usageCount: number;
  lastUsed?: string;
}

export interface SlideImageMatch {
  slideNumber: number;
  slideRole: SlideRole;
  matchedAsset: ImageAsset;
  confidence: number; // 0-100
  reason: string;
  suggestedPosition: 'full' | 'upper' | 'lower' | 'background';
  filterIntensity: number; // 0-100, how much brand color filter to apply
}

// Energy mapping for matching
const ENERGY_TO_MOOD: Record<string, 'high-energy' | 'medium' | 'calm'> = {
  'high': 'high-energy',
  'medium': 'medium',
  'calm': 'calm',
};

/**
 * Analyzes uploaded image and extracts energy profile
 * This would normally use AI vision, but we simulate with user input + AI analysis
 */
export async function analyzeImageAsset(
  file: File,
  aiDescription: string
): Promise<Omit<ImageAsset, 'id' | 'url' | 'uploadDate'>> {
  // Simulate AI analysis of image
  // In production, this would send image to vision API (Claude, GPT-4V, etc.)
  
  const mood = detectMoodFromDescription(aiDescription);
  const energyProfile = extractEnergyProfile(aiDescription);
  
  return {
    fileName: file.name,
    mood,
    description: aiDescription,
    tags: extractTags(aiDescription),
    energyProfile,
    usageCount: 0,
  };
}

/**
 * Matches uploaded images to slides based on narrative energy
 * This is the "Claude-like" matching from the video
 */
export function matchImagesToSlides(
  slides: Slide[],
  availableAssets: ImageAsset[]
): SlideImageMatch[] {
  const matches: SlideImageMatch[] = [];
  const usedAssetIds = new Set<string>();
  
  // Sort slides by priority (hook and verdict get first pick of high-energy)
  const priorityOrder = ['hook', 'verdict', 'why_it_matters', 'visual_example', 
                         'what_teams_get_wrong', 'correct_principle', '3_step_fix', 'cta'];
  
  const sortedSlides = [...slides].sort((a, b) => {
    return priorityOrder.indexOf(a.role) - priorityOrder.indexOf(b.role);
  });
  
  for (const slide of sortedSlides) {
    const slideEnergy = NARRATIVE_ENERGY[slide.role];
    const targetMood = ENERGY_TO_MOOD[slideEnergy.level];
    
    // Find best matching asset
    const match = findBestMatch(slide, availableAssets, usedAssetIds, targetMood);
    
    if (match) {
      usedAssetIds.add(match.matchedAsset.id);
      matches.push(match);
    }
  }
  
  return matches.sort((a, b) => a.slideNumber - b.slideNumber);
}

function findBestMatch(
  slide: Slide,
  assets: ImageAsset[],
  usedIds: Set<string>,
  targetMood: 'high-energy' | 'medium' | 'calm'
): SlideImageMatch | null {
  const slideEnergy = NARRATIVE_ENERGY[slide.role];
  
  // Score each available asset
  const scored = assets
    .filter(asset => !usedIds.has(asset.id))
    .map(asset => {
      let score = 0;
      const reasons: string[] = [];
      
      // Primary: Mood match
      if (asset.mood === targetMood) {
        score += 40;
        reasons.push(`mood matches ${slideEnergy.level} energy`);
      } else if (
        (targetMood === 'high-energy' && asset.mood === 'medium') ||
        (targetMood === 'calm' && asset.mood === 'medium')
      ) {
        score += 20; // Partial match
        reasons.push('mood is adjacent to target');
      }
      
      // Secondary: Content relevance
      const relevance = calculateContentRelevance(slide, asset);
      score += relevance.score;
      if (relevance.reason) reasons.push(relevance.reason);
      
      // Tertiary: Energy profile match
      const profileMatch = calculateEnergyProfileMatch(slide.role, asset.energyProfile);
      score += profileMatch.score;
      if (profileMatch.reason) reasons.push(profileMatch.reason);
      
      // Bonus: Unused assets preferred
      if (asset.usageCount === 0) {
        score += 10;
        reasons.push('fresh unused asset');
      }
      
      return { asset, score, reasons };
    });
  
  if (scored.length === 0) return null;
  
  // Sort by score and pick best
  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  
  return {
    slideNumber: slide.slideNumber,
    slideRole: slide.role,
    matchedAsset: best.asset,
    confidence: Math.min(100, best.score),
    reason: best.reasons.join('; '),
    suggestedPosition: determineImagePosition(slide.role),
    filterIntensity: determineFilterIntensity(slide.role),
  };
}

function calculateContentRelevance(
  slide: Slide,
  asset: ImageAsset
): { score: number; reason?: string } {
  const headline = slide.headline.toLowerCase();
  const description = asset.description.toLowerCase();
  const tags = asset.tags.map(t => t.toLowerCase());
  
  // Check for keyword matches
  const keywords: Record<string, string[]> = {
    'consent': ['consent', 'checkbox', 'form', 'agreement'],
    'data': ['data', 'information', 'files', 'digital'],
    'trust': ['trust', 'confidence', 'relationship', 'customer'],
    'business': ['business', 'company', 'office', 'professional'],
    'security': ['security', 'protection', 'safe', 'shield'],
  };
  
  for (const [theme, words] of Object.entries(keywords)) {
    const headlineMatch = words.some(w => headline.includes(w));
    const tagMatch = words.some(w => tags.includes(w));
    const descMatch = words.some(w => description.includes(w));
    
    if (headlineMatch && (tagMatch || descMatch)) {
      return { score: 25, reason: `thematic match: ${theme}` };
    }
  }
  
  return { score: 0 };
}

function calculateEnergyProfileMatch(
  role: SlideRole,
  profile: ImageAsset['energyProfile']
): { score: number; reason?: string } {
  const energy = NARRATIVE_ENERGY[role];
  
  switch (energy.level) {
    case 'high':
      if (profile.tension > 70) {
        return { score: 15, reason: 'high tension matches dramatic slide' };
      }
      break;
    case 'calm':
      if (profile.warmth > 70 && profile.tension < 30) {
        return { score: 15, reason: 'warm and calm matches CTA energy' };
      }
      break;
    case 'medium':
      if (profile.clarity > 60 && profile.authority > 50) {
        return { score: 15, reason: 'clarity and authority match principle slides' };
      }
      break;
  }
  
  return { score: 5 };
}

function determineImagePosition(role: SlideRole): 'full' | 'upper' | 'lower' | 'background' {
  switch (role) {
    case 'hook':
    case 'verdict':
      return 'background'; // Full bleed with text overlay
    case 'visual_example':
      return 'full'; // Side-by-side or centered
    case 'cta':
      return 'upper'; // Space for button below
    default:
      return 'background';
  }
}

function determineFilterIntensity(role: SlideRole): number {
  // Higher intensity for slides that need more brand cohesion
  switch (role) {
    case 'hook':
    case 'verdict':
      return 80; // Heavy brand filter
    case 'cta':
      return 60; // Medium filter
    default:
      return 40; // Light filter
  }
}

// Helper functions
function detectMoodFromDescription(description: string): 'high-energy' | 'medium' | 'calm' {
  const highWords = ['dramatic', 'intense', 'bold', 'high', 'energy', 'tension', 'dynamic', 'powerful'];
  const calmWords = ['calm', 'peaceful', 'soft', 'gentle', 'warm', 'inviting', 'serene', 'quiet'];
  
  const lower = description.toLowerCase();
  const highCount = highWords.filter(w => lower.includes(w)).length;
  const calmCount = calmWords.filter(w => lower.includes(w)).length;
  
  if (highCount > calmCount) return 'high-energy';
  if (calmCount > highCount) return 'calm';
  return 'medium';
}

function extractEnergyProfile(description: string): ImageAsset['energyProfile'] {
  // Simulate AI extracting energy characteristics
  // In production, this would come from vision API
  
  const lower = description.toLowerCase();
  
  return {
    tension: lower.includes('tension') || lower.includes('dramatic') ? 80 : 
             lower.includes('concern') ? 60 : 40,
    clarity: lower.includes('clear') || lower.includes('clean') ? 80 : 50,
    authority: lower.includes('professional') || lower.includes('authority') ? 75 : 45,
    warmth: lower.includes('warm') || lower.includes('inviting') ? 70 : 40,
  };
}

function extractTags(description: string): string[] {
  // Extract relevant tags from description
  const commonTags = [
    'professional', 'office', 'business', 'data', 'privacy', 'consent',
    'technology', 'modern', 'indian', 'corporate', 'digital', 'trust'
  ];
  
  const lower = description.toLowerCase();
  return commonTags.filter(tag => lower.includes(tag));
}

// Storage helpers (localStorage for MVP, can upgrade to DB)
const STORAGE_KEY = 'saralprivacy_image_assets';

export function saveImageAssets(assets: ImageAsset[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  }
}

export function loadImageAssets(): ImageAsset[] {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }
  return [];
}

export function addImageAsset(asset: ImageAsset): void {
  const assets = loadImageAssets();
  assets.push(asset);
  saveImageAssets(assets);
}

export function updateAssetUsage(assetId: string): void {
  const assets = loadImageAssets();
  const asset = assets.find(a => a.id === assetId);
  if (asset) {
    asset.usageCount++;
    asset.lastUsed = new Date().toISOString();
    saveImageAssets(assets);
  }
}

// Generate AI analysis prompt for image upload
export function generateImageAnalysisPrompt(): string {
  return `
Analyze this image and describe it in detail. Focus on:

1. MOOD & ENERGY:
   - Overall feeling (dramatic, calm, energetic, professional, etc.)
   - Emotional tone
   - Visual intensity

2. SUBJECT & SCENE:
   - What's happening in the image
   - Main subject(s)
   - Setting/environment
   - Action or pose

3. TECHNICAL QUALITIES:
   - Lighting style
   - Color palette
   - Composition
   - 4:5 vertical format suitability

4. BRAND FIT:
   - Would this work for a privacy consulting firm?
   - Professional context?
   - Indian business setting?

5. SUGGESTED USES:
   - Which type of carousel slide would this fit?
   - Hook (high energy)? Principle (authority)? CTA (warm)?

Provide a concise 2-3 sentence description that captures the essence.
`;
}
