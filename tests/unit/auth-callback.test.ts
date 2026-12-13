import { describe, expect, it } from 'vitest';
import {
  authCallbackErrorCode,
  isAuthOtpType,
  otpDestination,
  safeAuthNext,
} from '@/lib/auth/callback';
import { RESTABLECER_PATH } from '@/lib/auth/paths';

describe('auth callback', () => {
  it('solo acepta los tipos OTP usados por la app', () => {
    expect(isAuthOtpType('email')).toBe(true);
    expect(isAuthOtpType('signup')).toBe(true);
    expect(isAuthOtpType('recovery')).toBe(true);
    expect(isAuthOtpType('magiclink')).toBe(false);
    expect(isAuthOtpType(null)).toBe(false);
    expect(isAuthOtpType(undefined)).toBe(false);
  });

  it('manda recovery a restablecer y el resto al editor', () => {
    expect(otpDestination('recovery')).toBe(RESTABLECER_PATH);
    expect(otpDestination('email')).toBe('/editor');
    expect(otpDestination('signup')).toBe('/editor');
  });

  it('solo permite next hacia la pantalla de nueva contraseña', () => {
    expect(safeAuthNext(RESTABLECER_PATH)).toBe(RESTABLECER_PATH);
    expect(safeAuthNext('/editor')).toBe('/editor');
    expect(safeAuthNext('https://evil.example')).toBe('/editor');
    expect(safeAuthNext(null)).toBe('/editor');
  });

  it('distingue link de confirmación vencido de recuperación y OAuth', () => {
    expect(authCallbackErrorCode({ type: 'email' })).toBe('verificacion');
    expect(authCallbackErrorCode({ type: 'signup' })).toBe('verificacion');
    expect(authCallbackErrorCode({ flow: 'confirmacion' })).toBe('verificacion');
    expect(authCallbackErrorCode({ type: 'recovery' })).toBe('recuperacion');
    expect(authCallbackErrorCode({ flow: 'recuperacion' })).toBe('recuperacion');
    expect(authCallbackErrorCode({ next: RESTABLECER_PATH })).toBe('recuperacion');
    expect(authCallbackErrorCode({})).toBe('oauth');
  });
});
