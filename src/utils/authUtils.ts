import type { Language } from '../types/portal';

export interface AuthValidationResult {
  valid: boolean;
  error: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmailFormat(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function validateSignUpForm(
  input: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptedTerms: boolean;
  },
  lang: Language,
): AuthValidationResult {
  const cleanName = input.name.trim();
  const cleanEmail = input.email.trim();

  if (cleanName.length < 2) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'કૃપા કરીને તમારું પૂરું નામ (ઓછામાં ઓછા 2 અક્ષર) દાખલ કરો.'
          : 'Please enter your full name (at least 2 characters).',
    };
  }

  if (!isValidEmailFormat(cleanEmail)) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય ઇમેઇલ સરનામું દાખલ કરો.'
          : 'Please enter a valid email address.',
    };
  }

  if (input.password.length < 6) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'પાસવર્ડ ઓછામાં ઓછો 6 અક્ષરનો હોવો જોઈએ.'
          : 'Password must be at least 6 characters long.',
    };
  }

  if (input.password !== input.confirmPassword) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'પાસવર્ડ અને કન્ફર્મ પાસવર્ડ મેળ ખાતા નથી.'
          : 'Password and confirm password do not match.',
    };
  }

  if (!input.acceptedTerms) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'આગળ વધવા માટે નિયમો અને પ્રાઇવસી પોલિસી સ્વીકારો.'
          : 'Please accept the Terms & Privacy Policy to continue.',
    };
  }

  return { valid: true, error: '' };
}

export function validateSignInForm(
  input: { email: string; password: string },
  lang: Language,
): AuthValidationResult {
  const cleanEmail = input.email.trim();

  if (!isValidEmailFormat(cleanEmail)) {
    return {
      valid: false,
      error:
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય ઇમેઇલ સરનામું દાખલ કરો.'
          : 'Please enter a valid email address.',
    };
  }

  if (!input.password) {
    return {
      valid: false,
      error:
        lang === 'gu' ? 'કૃપા કરીને તમારો પાસવર્ડ દાખલ કરો.' : 'Please enter your password.',
    };
  }

  return { valid: true, error: '' };
}

export function getFirebaseAuthErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = (err as { code?: unknown }).code;
    if (typeof code === 'string') return code;
  }
  const msg = err instanceof Error ? err.message : String(err ?? '');
  const match = msg.match(/auth\/[a-z0-9-]+/i);
  return match ? match[0].toLowerCase() : '';
}

export function formatFirebaseAuthError(err: unknown, lang: Language): string {
  const code = getFirebaseAuthErrorCode(err);

  switch (code) {
    case 'auth/email-already-in-use':
      return lang === 'gu'
        ? 'આ ઇમેઇલથી ખાતું પહેલેથી બનેલું છે. કૃપા કરીને સાઇન ઇન કરો.'
        : 'An account already exists with this email. Please sign in instead.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return lang === 'gu'
        ? 'ઇમેઇલ અથવા પાસવર્ડ ખોટો છે. ફરી તપાસીને પ્રયાસ કરો.'
        : 'Incorrect email or password. Please check and try again.';
    case 'auth/weak-password':
      return lang === 'gu'
        ? 'પાસવર્ડ નબળો છે. ઓછામાં ઓછા 6 અક્ષરો/અંકો વાપરો.'
        : 'Password is too weak. Use at least 6 characters.';
    case 'auth/invalid-email':
      return lang === 'gu'
        ? 'માન્ય ઇમેઇલ સરનામું દાખલ કરો.'
        : 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return lang === 'gu'
        ? 'ઘણા પ્રયાસો થયા છે. થોડી વાર પછી ફરી પ્રયાસ કરો.'
        : 'Too many attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return lang === 'gu'
        ? 'ઇમેઇલ/પાસવર્ડ સાઇન ઇન હાલ સક્રિય નથી. કૃપા કરીને "Google થી ચાલુ રાખો" બટન વાપરો.'
        : 'Email/Password sign-in is not enabled yet. Please use "Continue with Google" for now.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return lang === 'gu'
        ? 'સાઇન ઇન પોપઅપ બંધ કરવામાં આવ્યું.'
        : 'Sign-in popup was closed.';
    case 'auth/unauthorized-domain':
      return lang === 'gu'
        ? 'આ ડોમેન હજુ Google સાઇન ઇન માટે માન્ય નથી.'
        : 'This domain is not authorized for sign-in yet.';
    case 'auth/network-request-failed':
      return lang === 'gu'
        ? 'ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.'
        : 'Network error. Please check your connection and try again.';
    default:
      return lang === 'gu'
        ? 'સાઇન ઇન / સાઇન અપ પૂર્ણ થઈ શક્યું નહીં. ફરી પ્રયાસ કરો.'
        : 'Could not complete authentication. Please try again.';
  }
}
