import { NextRequest } from 'next/server';

/**
 * Validate that a base URL is safe for server-side fetch (prevent SSRF).
 * Rejects private/internal IPs and non-HTTPS URLs (except localhost for dev).
 */
function isAllowedBaseUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    // Must be HTTP(S)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;

    // Allow localhost/127.0.0.1 for dev (HTTP ok)
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true;

    // Block non-HTTPS for remote hosts
    if (parsed.protocol !== 'https:') return false;

    // Block private/internal IP ranges
    const blockedPatterns = [
      /^10\./, /^172\.(1[6-9]|2\d|3[0-1])\./, /^192\.168\./,
      /^169\.254\./, /^0\./, /^127\./, /^100\.(6[4-9]|[7-9]\d|1[0-2]\d)\./,
      /^fd[0-9a-f]{2}:/, /^fe80:/, /^::1$/, /^fc/,
    ];
    if (blockedPatterns.some((p) => p.test(hostname))) return false;

    // Block metadata endpoints
    if (hostname === 'metadata.google.internal') return false;

    return true;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const provider = request.headers.get("x-provider") || 'openai';
  const apiKey = request.headers.get("x-api-key") || '';
  const baseURL = request.headers.get("x-base-url") || '';

  if (!apiKey) {
    return Response.json({ models: [] });
  }

  // Validate custom base URL to prevent SSRF
  if (baseURL && !isAllowedBaseUrl(baseURL)) {
    return Response.json({ error: 'Invalid base URL' }, { status: 400 });
  }

  try {
    let models: { id: string }[] = [];

    switch (provider) {
      case 'anthropic': {
        const url = baseURL
          ? `${baseURL.replace(/\/$/, '')}/v1/models`
          : 'https://api.anthropic.com/v1/models';
        const res = await fetch(url, {
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
        });
        if (!res.ok) return Response.json({ models: [] });
        const data = await res.json();
        models = (data.data ?? []).map((m: { id: string }) => ({ id: m.id }));
        break;
      }

      case 'gemini': {
        const url = baseURL
          ? `${baseURL.replace(/\/$/, '')}/models?key=${apiKey}`
          : `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const res = await fetch(url);
        if (!res.ok) return Response.json({ models: [] });
        const data = await res.json();
        models = (data.models ?? []).map((m: { name: string }) => ({
          id: m.name.replace(/^models\//, ''),
        }));
        break;
      }

      default: {
        // openai
        const effectiveBaseURL = baseURL || 'https://api.openai.com/v1';
        const res = await fetch(`${effectiveBaseURL}/models`, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });
        if (!res.ok) return Response.json({ models: [] });
        const data = await res.json();
        models = (data.data ?? data).map((m: { id: string }) => ({ id: m.id }));
        break;
      }
    }

    return Response.json({ models });
  } catch {
    return Response.json({ models: [] });
  }
}
