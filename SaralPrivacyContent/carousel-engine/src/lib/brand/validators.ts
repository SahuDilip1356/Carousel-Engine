/**
 * Brand Compliance Validators
 * Hard-coded checks for SaralPrivacy brand guidelines
 */

import { Slide, BrandComplianceReport, BrandIssue } from '@/lib/slides/types';
import { 
  PROHIBITED_PHRASES, 
  REPLACEMENTS, 
  SLIDE_BACKGROUNDS,
  VALIDATION_THRESHOLDS,
  SLIDE_DEFAULTS 
} from './constants';

export function validateBrandCompliance(slides: Slide[]): BrandComplianceReport {
  const issues: BrandIssue[] = [];
  const checks = {
    structure: false,
    prohibitedPhrases: false,
    sentenceCase: false,
    threeStepFormat: false,
    backgrounds: false,
    ctaFormat: false,
  };
  
  // 1. Structure check: exactly 8 slides in correct order
  checks.structure = validateStructure(slides, issues);
  
  // 2. Prohibited phrases check
  checks.prohibitedPhrases = validateProhibitedPhrases(slides, issues);
  
  // 3. Sentence case check
  checks.sentenceCase = validateSentenceCase(slides, issues);
  
  // 4. 3-step format check (slide 5)
  checks.threeStepFormat = validateThreeStepFormat(slides, issues);
  
  // 5. Background assignment check
  checks.backgrounds = validateBackgrounds(slides, issues);
  
  // 6. CTA format check (slide 8)
  checks.ctaFormat = validateCtaFormat(slides, issues);
  
  // Calculate score
  const checkCount = Object.values(checks).length;
  const passedChecks = Object.values(checks).filter(Boolean).length;
  const issuePenalty = issues.filter(i => i.type === 'error').length * 5 + 
                       issues.filter(i => i.type === 'warning').length * 2;
  
  const score = Math.max(0, Math.min(100, 
    Math.round((passedChecks / checkCount) * 100) - issuePenalty
  ));
  
  return {
    score,
    passed: score >= VALIDATION_THRESHOLDS.minBrandScore,
    issues,
    checks,
  };
}

function validateStructure(slides: Slide[], issues: BrandIssue[]): boolean {
  if (slides.length !== 8) {
    issues.push({
      slideNumber: 0,
      type: 'error',
      message: `Carousel must have exactly 8 slides, found ${slides.length}`,
    });
    return false;
  }
  
  const expectedRoles = [
    'hook',
    'why_it_matters',
    'what_teams_get_wrong',
    'correct_principle',
    '3_step_fix',
    'visual_example',
    'verdict',
    'cta',
  ];
  
  for (let i = 0; i < 8; i++) {
    if (slides[i].role !== expectedRoles[i]) {
      issues.push({
        slideNumber: i + 1,
        type: 'error',
        message: `Slide ${i + 1} should be "${expectedRoles[i]}", found "${slides[i].role}"`,
      });
      return false;
    }
  }
  
  return true;
}

function validateProhibitedPhrases(slides: Slide[], issues: BrandIssue[]): boolean {
  let hasIssues = false;
  
  slides.forEach((slide) => {
    const allText = `${slide.headline} ${slide.bodyLines.join(' ')}`.toLowerCase();
    
    PROHIBITED_PHRASES.forEach((phrase) => {
      if (allText.includes(phrase.toLowerCase())) {
        issues.push({
          slideNumber: slide.slideNumber,
          type: 'error',
          message: `Prohibited phrase: "${phrase}"`,
          suggestion: REPLACEMENTS[phrase] || 'Rephrase using privacy readiness language',
        });
        hasIssues = true;
      }
    });
  });
  
  return !hasIssues;
}

function validateSentenceCase(slides: Slide[], issues: BrandIssue[]): boolean {
  let hasIssues = false;
  
  slides.forEach((slide) => {
    const headline = slide.headline;
    
    // Check if it's Title Case (more than 50% of words capitalized)
    const words = headline.split(' ');
    const capitalizedWords = words.filter(w => 
      w.length > 3 && w[0] === w[0].toUpperCase() && w.slice(1) === w.slice(1).toLowerCase()
    );
    
    if (capitalizedWords.length > words.length * 0.5) {
      issues.push({
        slideNumber: slide.slideNumber,
        type: 'warning',
        message: 'Headline appears to be Title Case instead of sentence case',
        suggestion: 'Use sentence case: capitalize first word and proper nouns only',
      });
      hasIssues = true;
    }
    
    // Check for ALL CAPS
    if (headline === headline.toUpperCase() && headline.length > 5) {
      issues.push({
        slideNumber: slide.slideNumber,
        type: 'error',
        message: 'Headline is ALL CAPS',
        suggestion: 'Use sentence case',
      });
      hasIssues = true;
    }
  });
  
  return !hasIssues;
}

function validateThreeStepFormat(slides: Slide[], issues: BrandIssue[]): boolean {
  const slide5 = slides.find(s => s.slideNumber === 5);
  
  if (!slide5) {
    issues.push({
      slideNumber: 5,
      type: 'error',
      message: 'Slide 5 (3-step fix) is missing',
    });
    return false;
  }
  
  const bodyLines = slide5.bodyLines;
  
  // Check for exactly 3 lines
  if (bodyLines.length !== 3) {
    issues.push({
      slideNumber: 5,
      type: 'error',
      message: `Slide 5 must have exactly 3 steps, found ${bodyLines.length}`,
    });
    return false;
  }
  
  // Check numbering format (1. 2. 3.)
  const numberedLines = bodyLines.filter(line => /^\d+\./.test(line.trim()));
  if (numberedLines.length !== 3) {
    issues.push({
      slideNumber: 5,
      type: 'warning',
      message: 'Steps should be numbered (1. 2. 3.)',
    });
  }
  
  // Check action verbs
  const actionVerbs = ['separate', 'say', 'let', 'check', 'document', 'audit', 'delete', 'add', 'remove', 'create'];
  const hasActionVerbs = bodyLines.some(line => 
    actionVerbs.some(verb => line.toLowerCase().includes(verb))
  );
  
  if (!hasActionVerbs) {
    issues.push({
      slideNumber: 5,
      type: 'warning',
      message: 'Steps should start with action verbs',
    });
  }
  
  return numberedLines.length === 3;
}

function validateBackgrounds(slides: Slide[], issues: BrandIssue[]): boolean {
  let hasIssues = false;
  
  slides.forEach((slide) => {
    const expectedBg = SLIDE_BACKGROUNDS[slide.slideNumber];
    if (slide.backgroundStyle !== expectedBg) {
      issues.push({
        slideNumber: slide.slideNumber,
        type: 'error',
        message: `Background should be "${expectedBg}" for slide ${slide.slideNumber}`,
      });
      hasIssues = true;
    }
  });
  
  return !hasIssues;
}

function validateCtaFormat(slides: Slide[], issues: BrandIssue[]): boolean {
  const slide8 = slides.find(s => s.slideNumber === 8);
  
  if (!slide8) {
    issues.push({
      slideNumber: 8,
      type: 'error',
      message: 'Slide 8 (CTA) is missing',
    });
    return false;
  }
  
  const expectedCta = SLIDE_DEFAULTS.primaryCTA.toLowerCase();
  const headline = slide8.headline.toLowerCase();
  
  if (!headline.includes(expectedCta.toLowerCase())) {
    issues.push({
      slideNumber: 8,
      type: 'warning',
      message: `CTA headline should include "${SLIDE_DEFAULTS.primaryCTA}"`,
      suggestion: 'Use exact phrase: "Take Free Assessment"',
    });
    return false;
  }
  
  return true;
}

// Auto-fix function for common issues
export function autoFixSlide(slide: Slide): Slide {
  let fixedHeadline = slide.headline;
  let fixedBodyLines = [...slide.bodyLines];
  
  // Fix prohibited phrases
  Object.entries(REPLACEMENTS).forEach(([bad, good]) => {
    fixedHeadline = fixedHeadline.replace(new RegExp(bad, 'gi'), good);
    fixedBodyLines = fixedBodyLines.map(line => 
      line.replace(new RegExp(bad, 'gi'), good)
    );
  });
  
  // Fix case
  fixedHeadline = toSentenceCase(fixedHeadline);
  
  return {
    ...slide,
    headline: fixedHeadline,
    bodyLines: fixedBodyLines,
  };
}

function toSentenceCase(str: string): string {
  // Don't lowercase if it's already mostly lowercase
  if (str === str.toLowerCase()) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  // Convert to lowercase, then capitalize first letter
  const lower = str.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
