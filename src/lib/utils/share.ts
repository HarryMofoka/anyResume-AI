import { NextRequest } from 'next/server';

/**
 * generateShareToken component/function.
 * Handles core logic or rendering for this module.
 */
export function generateShareToken(): string {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 16);
}

/**
 * getShareUrl component/function.
 * Handles core logic or rendering for this module.
 */
export function getShareUrl(token: string, request: NextRequest): string {
  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || 'https';
  const origin = host ? `${proto}://${host}` : request.nextUrl.origin;
  return `${origin}/share/${token}`;
}

/**
 * Hash a password with a random salt using SHA-256.
 * Returns "salt:hash" so the salt is stored alongside the hash.
 */
export async function hashPassword(password: string, existingSalt?: string): Promise<string> {
  const salt = existingSalt || generateSalt();
  const encoder = new TextEncoder();
  const data = encoder.encode(salt + password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hash = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${salt}:${hash}`;
}

/**
 * Verify a password against a stored "salt:hash" string.
 * Also supports legacy unsalted hashes for backward compatibility.
 */
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  if (storedHash.includes(':')) {
    // New format: "salt:hash"
    const [salt] = storedHash.split(":");
    const computed = await hashPassword(password, salt);
    return timingSafeEqual(computed, storedHash);
  }
  // Legacy format: plain SHA-256 hash (no salt) — backward compatibility
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const legacyHash = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  return timingSafeEqual(legacyHash, storedHash);
}

function generateSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Constant-time string comparison to prevent timing attacks.
 */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}
