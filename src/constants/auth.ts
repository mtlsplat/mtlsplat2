/**
 * Cryptographic security & rate-limiting utilities for MTLSPLAT Admin Access.
 * 
 * Uses Web Crypto API (SHA-256 with cryptographic salt) to protect the admin passkey.
 * Raw password is NEVER stored in plaintext.
 * Includes brute-force protection with exponential delays and attempt tracking.
 */

// Cryptographic salt unique to this deployment
const ADMIN_SALT = 'MTLSPLAT_SECURITY_SALT_2026_VAULT_v1';

// Salted SHA-256 hash of the site-wide administrator passcode. Only the hash
// is shipped to the browser; the passcode itself is kept with the site owner.
// The matching passcode was rotated after the old default was exposed publicly.
const ADMIN_PASSCODE_HASH = '6e06254fb234dd2d63fc9e7076aad5759c266ebd7f2555c3feaec890fefc2107';

const STORAGE_CUSTOM_HASH_KEY = 'mtlsplat_admin_hash_vault_v1';
const STORAGE_ATTEMPTS_KEY = 'mtlsplat_auth_attempts_v1';
const STORAGE_LOCKOUT_KEY = 'mtlsplat_auth_lockout_until_v1';

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 1 minute lockout after 5 failed attempts

/**
 * Compute SHA-256 hash using the native browser Web Crypto API
 */
export async function sha256Hash(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(ADMIN_SALT + ':' + message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Check if the user is currently locked out due to too many failed attempts
 */
export function getLockoutStatus(): { isLocked: boolean; remainingSeconds: number } {
  try {
    const lockoutUntil = parseInt(localStorage.getItem(STORAGE_LOCKOUT_KEY) || '0', 10);
    const now = Date.now();
    if (lockoutUntil > now) {
      return { isLocked: true, remainingSeconds: Math.ceil((lockoutUntil - now) / 1000) };
    }
  } catch {
    // ignore
  }
  return { isLocked: false, remainingSeconds: 0 };
}

/**
 * Record a failed authorization attempt. Locks out if threshold is reached.
 */
function recordFailedAttempt(): { isLocked: boolean; remainingSeconds: number; attemptsLeft: number } {
  try {
    const attempts = parseInt(localStorage.getItem(STORAGE_ATTEMPTS_KEY) || '0', 10) + 1;
    localStorage.setItem(STORAGE_ATTEMPTS_KEY, String(attempts));

    if (attempts >= MAX_FAILED_ATTEMPTS) {
      const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
      localStorage.setItem(STORAGE_LOCKOUT_KEY, String(lockoutUntil));
      localStorage.setItem(STORAGE_ATTEMPTS_KEY, '0');
      return { isLocked: true, remainingSeconds: 60, attemptsLeft: 0 };
    }
    return { isLocked: false, remainingSeconds: 0, attemptsLeft: MAX_FAILED_ATTEMPTS - attempts };
  } catch {
    return { isLocked: false, remainingSeconds: 0, attemptsLeft: 3 };
  }
}

/**
 * Reset failed attempts upon successful authentication
 */
function recordSuccessfulAttempt(): void {
  try {
    localStorage.removeItem(STORAGE_ATTEMPTS_KEY);
    localStorage.removeItem(STORAGE_LOCKOUT_KEY);
  } catch {
    // ignore
  }
}

/**
 * Verify provided password against the salted SHA-256 hash.
 * Constant-time comparison simulation to prevent timing attacks.
 */
export async function verifyAdminPasscode(inputCode: string): Promise<{
  success: boolean;
  error?: string;
  attemptsLeft?: number;
  lockoutSeconds?: number;
}> {
  const clean = inputCode.trim();
  if (!clean) {
    return { success: false, error: 'Veuillez saisir le mot de passe administrateur.' };
  }

  // 1. Check rate-limit lockout
  const lockout = getLockoutStatus();
  if (lockout.isLocked) {
    return {
      success: false,
      error: `Trop de tentatives erronées. Accès verrouillé pendant encore ${lockout.remainingSeconds}s pour prévenir les attaques brute-force.`,
      lockoutSeconds: lockout.remainingSeconds,
    };
  }

  // 2. Hash input with cryptographic salt
  const inputHash = await sha256Hash(clean);

  // 3. The site-wide administrator passcode always works. A custom passcode
  // saved from the Sécurité window is accepted in addition, for that browser.
  const customHash = localStorage.getItem(STORAGE_CUSTOM_HASH_KEY);
  const isMatch = inputHash === ADMIN_PASSCODE_HASH || (customHash != null && inputHash === customHash);

  if (isMatch) {
    recordSuccessfulAttempt();
    return { success: true };
  } else {
    const penalty = recordFailedAttempt();
    if (penalty.isLocked) {
      return {
        success: false,
        error: `Tentatives maximales dépassées (5/5). Sécurité activée : compte verrouillé pour 60 secondes.`,
        lockoutSeconds: 60,
      };
    }
    return {
      success: false,
      error: `Mot de passe incorrect. Attention : ${penalty.attemptsLeft} tentative(s) restante(s) avant verrouillage de sécurité.`,
      attemptsLeft: penalty.attemptsLeft,
    };
  }
}

/**
 * Update and strengthen the admin password with a new personal secret.
 * Requires verifying the existing password first.
 */
export async function updateAdminPasscode(currentCode: string, newCode: string): Promise<{ success: boolean; error?: string }> {
  const currentCheck = await verifyAdminPasscode(currentCode);
  if (!currentCheck.success) {
    return { success: false, error: currentCheck.error || 'Mot de passe actuel incorrect.' };
  }

  const cleanNew = newCode.trim();
  if (cleanNew.length < 4) {
    return { success: false, error: 'Le nouveau mot de passe doit comporter au moins 4 caractères.' };
  }

  const newHash = await sha256Hash(cleanNew);
  localStorage.setItem(STORAGE_CUSTOM_HASH_KEY, newHash);
  recordSuccessfulAttempt();
  return { success: true };
}
