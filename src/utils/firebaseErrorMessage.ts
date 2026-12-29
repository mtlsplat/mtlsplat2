/**
 * Convert Firebase/Firestore errors into a short, user-facing French message.
 * The detailed error is still logged by firebase.ts for diagnostics.
 */
export function firebaseErrorMessage(error: unknown, fallback: string): string {
  const raw = error instanceof Error ? error.message : String(error ?? '');

  if (/permission|insufficient/i.test(raw)) {
    return "Accès refusé. Votre session administrateur n'est pas valide ou a expiré.";
  }

  try {
    const parsed = JSON.parse(raw) as { error?: string };
    if (typeof parsed.error === 'string') {
      if (/permission|insufficient/i.test(parsed.error)) {
        return "Accès refusé. Votre session administrateur n'est pas valide ou a expiré.";
      }
      return fallback;
    }
  } catch {
    // Not a JSON-wrapped Firestore error.
  }

  if (raw && raw.length < 240 && !raw.startsWith('{"error"')) {
    return raw;
  }

  return fallback;
}
