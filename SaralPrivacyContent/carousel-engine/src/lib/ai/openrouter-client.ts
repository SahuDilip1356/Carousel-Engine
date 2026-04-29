/**
 * OpenRouter AI Client
 * Primary AI provider for carousel generation
 */

import OpenAI from 'openai';
import { ModelConfig, OPENROUTER_MODELS } from '@/lib/slides/types';

export function getOpenRouterClient(): OpenAI {
  const apiKey = process.env.OPENROUTER_API_KEY;
  
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY environment variable is required');
  }
  
  return new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey,
    defaultHeaders: {
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      'X-Title': 'SaralPrivacy Carousel Engine',
    },
  });
}

export async function generateWithModel(
  prompt: string,
  config: ModelConfig = OPENROUTER_MODELS.claude
): Promise<string> {
  const client = getOpenRouterClient();
  
  try {
    const response = await client.chat.completions.create({
      model: config.model,
      messages: [
        {
          role: 'system',
          content: 'You are a professional B2B content strategist for SaralPrivacy, an Indian privacy consulting firm. You write sharp, practical content for business operators.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: config.temperature,
      max_tokens: config.maxTokens,
      ...(config.responseFormat === 'json' && {
        response_format: { type: 'json_object' },
      }),
    });
    
    const content = response.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error('Empty response from AI model');
    }
    
    return content;
    
  } catch (error) {
    console.error('OpenRouter API error:', error);
    
    // If primary model fails, try fallback
    if (config.model !== OPENROUTER_MODELS.gpt4mini.model) {
      console.log('Retrying with fallback model...');
      return generateWithModel(prompt, OPENROUTER_MODELS.gpt4mini);
    }
    
    throw error;
  }
}

export async function generateJSON<T>(
  prompt: string,
  config: ModelConfig = OPENROUTER_MODELS.claude
): Promise<T> {
  const content = await generateWithModel(prompt, {
    ...config,
    responseFormat: 'json',
  });
  
  try {
    return JSON.parse(content) as T;
  } catch (error) {
    console.error('Failed to parse JSON response:', content);
    throw new Error('Invalid JSON response from AI model');
  }
}
