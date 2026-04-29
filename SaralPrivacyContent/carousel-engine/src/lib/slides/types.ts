/**
 * TypeScript Types for Carousel System
 */

export type SlideRole = 
  | 'hook'
  | 'why_it_matters'
  | 'what_teams_get_wrong'
  | 'correct_principle'
  | '3_step_fix'
  | 'visual_example'
  | 'verdict'
  | 'cta';

export type BackgroundStyle = 'trust_navy' | 'cloud_50';

export type InputType = 'text' | 'url' | 'both';

export interface Slide {
  slideNumber: number;
  role: SlideRole;
  headline: string;
  bodyLines: string[];
  backgroundStyle: BackgroundStyle;
  visualIntent: string;
}

export interface ImagePrompt {
  slideNumber: number;
  prompt: string;
  negativePrompt: string;
  slideRole: SlideRole;
}

export interface CarouselRequest {
  inputType: InputType;
  textInput?: string;
  urlInput?: string;
  context?: string;
}

export interface CarouselResponse {
  id: string;
  topic: string;
  slides: Slide[];
  imagePrompts: ImagePrompt[];
  compliance: BrandComplianceReport;
  generatedAt: string;
}

export interface BrandIssue {
  slideNumber: number;
  type: 'error' | 'warning';
  message: string;
  suggestion?: string;
}

export interface BrandComplianceReport {
  score: number;
  passed: boolean;
  issues: BrandIssue[];
  checks: {
    structure: boolean;
    prohibitedPhrases: boolean;
    sentenceCase: boolean;
    threeStepFormat: boolean;
    backgrounds: boolean;
    ctaFormat: boolean;
  };
}

export interface ExportOptions {
  format: 'png' | 'pdf';
  slides: Slide[];
  images?: string[]; // URLs or base64
}

export interface SlideImageMatch {
  slideNumber: number;
  slideRole: SlideRole;
  matchedAsset: {
    id: string;
    url: string;
    mood: 'high-energy' | 'medium' | 'calm';
    description: string;
    usageCount: number;
  };
  confidence: number;
  reason: string;
  suggestedPosition: 'full' | 'upper' | 'lower' | 'background';
  filterIntensity: number;
}

export interface ScrapedContent {
  url: string;
  title: string;
  content: string;
  excerpt: string;
}

// AI Model Configuration
export interface ModelConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  responseFormat?: 'json' | 'text';
}

export const OPENROUTER_MODELS: Record<string, ModelConfig> = {
  claude: {
    model: 'anthropic/claude-3.5-sonnet',
    temperature: 0.3,
    maxTokens: 2000,
    responseFormat: 'json',
  },
  gpt4mini: {
    model: 'openai/gpt-4o-mini',
    temperature: 0.4,
    maxTokens: 2000,
    responseFormat: 'json',
  },
};
