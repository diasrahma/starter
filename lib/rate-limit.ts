// Simple in-memory rate limiting for login attempts
// In production, use Redis or a proper rate limiting service

interface RateLimitEntry {
    count: number;
    resetTime: number;
}

const loginAttempts = new Map<string, RateLimitEntry>();

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 60 * 1000; // 1 minute

export function checkRateLimit(identifier: string): { allowed: boolean; remaining: number; resetIn: number } {
    const now = Date.now();
    const entry = loginAttempts.get(identifier);
    
    // Clean up expired entries periodically
    if (loginAttempts.size > 1000) {
        for (const [key, val] of loginAttempts.entries()) {
            if (now > val.resetTime) {
                loginAttempts.delete(key);
            }
        }
    }
    
    if (!entry || now > entry.resetTime) {
        // First attempt or window expired
        loginAttempts.set(identifier, { count: 1, resetTime: now + WINDOW_MS });
        return { allowed: true, remaining: MAX_ATTEMPTS - 1, resetIn: WINDOW_MS };
    }
    
    if (entry.count >= MAX_ATTEMPTS) {
        // Rate limited
        return { allowed: false, remaining: 0, resetIn: entry.resetTime - now };
    }
    
    // Increment count
    entry.count++;
    loginAttempts.set(identifier, entry);
    
    return { allowed: true, remaining: MAX_ATTEMPTS - entry.count, resetIn: entry.resetTime - now };
}

export function resetRateLimit(identifier: string): void {
    loginAttempts.delete(identifier);
}
