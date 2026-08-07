import { NextRequest } from 'next/server';
import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

export interface AIConfig {
  provider: string;
  apiKey: string;
  baseURL: string;
  model: string;
}

/**
 * extractAIConfig component/function.
 * Handles core logic or rendering for this module.
 */
export function extractAIConfig(request: NextRequest): AIConfig {
  const provider = request.headers.get("x-provider") || 'openai';
  const apiKey = request.headers.get("x-api-key") || '';
  const rawBaseURL = request.headers.get("x-base-url") || 'https://api.openai.com/v1';
  const model = request.headers.get("x-model") || 'gpt-4o';

  // Validate base URL to prevent SSRF (reject internal/private network addresses)
  const baseURL = isAllowedBaseUrl(rawBaseURL) ? rawBaseURL : 'https://api.openai.com/v1';

  return { provider, apiKey, baseURL, model };
}

/**
 * Validate that a base URL is safe for server-side fetch (prevent SSRF).
 * Rejects private/internal IPs and non-HTTPS URLs (except localhost for dev).
 */
function isAllowedBaseUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
    if (parsed.protocol !== 'https:') return false;

    const blockedPatterns = [
      /^10\./, /^172\.(1[6-9]|2\d|3[0-1])\./, /^192\.168\./,
      /^169\.254\./, /^0\./, /^127\./, /^100\.(6[4-9]|[7-9]\d|1[0-2]\d)\./,
    ];
    if (blockedPatterns.some((p) => p.test(hostname))) return false;
    if (hostname === 'metadata.google.internal') return false;

    return true;
  } catch {
    return false;
  }
}

/**
 * getModel component/function.
 * Handles core logic or rendering for this module.
 */
export function getModel(config: AIConfig, modelOverride?: string) {
  if (!config.apiKey) {
    throw new AIConfigError('API key is required. Please configure it in Settings.');
  }
  const modelId = modelOverride || config.model;

  switch (config.provider) {
    case 'anthropic': {
      const p = createAnthropic({ apiKey: config.apiKey, baseURL: config.baseURL || undefined });
      return p(modelId);
    }
    case 'gemini': {
      const p = createGoogleGenerativeAI({ apiKey: config.apiKey, baseURL: config.baseURL || undefined });
      return p(modelId);
    }
    default: {
      const p = createOpenAI({ apiKey: config.apiKey, baseURL: config.baseURL });
      return p.chat(modelId);
    }
  }
}

/**
 * Returns providerOptions for JSON mode — only applicable to OpenAI-compatible providers.
 */
export function getJsonProviderOptions(config: AIConfig) {
  if (config.provider === 'openai') {
    return { openai: { response_format: { type: 'json_object' as const } } };
  }
  return {} as Record<string, never>;
}

export class AIConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AIConfigError';
  }
}
