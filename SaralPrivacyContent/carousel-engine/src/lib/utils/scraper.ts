/**
 * URL Content Scraper
 * Extracts article content from web pages
 */

import * as cheerio from 'cheerio';
import { ScrapedContent } from '@/lib/slides/types';

export async function scrapeUrl(url: string): Promise<ScrapedContent> {
  try {
    // Validate URL
    const validatedUrl = new URL(url);
    
    // Fetch content
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SaralPrivacyBot/1.0)',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.status} ${response.statusText}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    
    // Remove non-content elements
    $('script, style, nav, footer, header, aside, .advertisement, .ad, .social-share').remove();
    
    // Extract title
    const title = $('title').text() || 
                  $('h1').first().text() || 
                  $('meta[property="og:title"]').attr('content') || 
                  'Untitled';
    
    // Try to find main content
    let content = '';
    
    // Priority: article tag > main tag > content classes > body
    const articleContent = $('article').text();
    if (articleContent && articleContent.length > 200) {
      content = articleContent;
    } else {
      const mainContent = $('main').text();
      if (mainContent && mainContent.length > 200) {
        content = mainContent;
      } else {
        // Try common content selectors
        const contentSelectors = [
          '.content',
          '.post-content',
          '.entry-content',
          '.article-content',
          '[role="main"]',
          '.blog-post',
        ];
        
        for (const selector of contentSelectors) {
          const selected = $(selector).text();
          if (selected && selected.length > 200) {
            content = selected;
            break;
          }
        }
        
        // Fallback to body
        if (!content) {
          content = $('body').text();
        }
      }
    }
    
    // Clean up text
    content = content
      .replace(/\s+/g, ' ')
      .replace(/\n+/g, '\n')
      .trim();
    
    // Create excerpt (first 200 chars)
    const excerpt = content.slice(0, 200).trim() + (content.length > 200 ? '...' : '');
    
    return {
      url: validatedUrl.toString(),
      title: title.trim(),
      content: content.slice(0, 8000), // Limit content
      excerpt,
    };
    
  } catch (error) {
    console.error('Scraping error:', error);
    throw new Error(`Failed to scrape URL: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Validate if a string is a valid URL
export function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// Clean and truncate text for AI input
export function prepareTextForAI(text: string, maxLength: number = 5000): string {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
