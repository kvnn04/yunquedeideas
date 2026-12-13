/**
 * Reglas puras del callback de Auth. Se separan del route para poder testearlas
 * sin Supabase ni cookies.
 *
 * Dos caminos de verificación:
 * - `code` (PKCE): lo usa OAuth, la recuperación y el link por defecto de
 *   Supabase. Depende del code verifier guardado en el navegador de origen.
 * - `token_hash` + `type`: lo usa el template propio de Supabase. No depende
 *   del navegador, así que el correo se puede abrir desde el celular u otra
 *   computadora.
 */

import { RESTABLECER_PATH } from './paths';

/** Tipos de OTP que este callback acepta (allowlist, nunca el query crudo). */
export const AUTH_OTP_TYPES = ['email', 'signup', 'recovery'] as const;
export type AuthOtpType = (typeof AUTH_OTP_TYPES)[number];

/** Flujo declarado por el cliente al pedir el correo (para errores claros). */
export type AuthCallbackFlow = 'confirmacion' | 'recuperacion';

export function isAuthOtpType(value: unknown): value is AuthOtpType {
  return typeof value === 'string' && (AUTH_OTP_TYPES as readonly string[]).includes(value);
}

/** `next` solo puede apuntar a la pantalla de nueva contraseña. */
export function safeAuthNext(value: string | null | undefined): string {
  return value === RESTABLECER_PATH ? RESTABLECER_PATH : '/editor';
}

/** Destino posterior a un `verifyOtp` exitoso. */
export function otpDestination(type: AuthOtpType): string {
  return type === 'recovery' ? RESTABLECER_PATH : '/editor';
}

export function authCallbackErrorCode(input: {
  next?: string | null;
  type?: string | null;
  flow?: string | null;
}): 'recuperacion' | 'verificacion' | 'oauth' {
  /* En un link token_hash el `type` es la fuente de verdad. */
  if (input.type === 'recovery') return 'recuperacion';
  if (input.type === 'email' || input.type === 'signup') return 'verificacion';

  /* En PKCE no hay type: lo deduce el flujo que declaró el cliente. */
  if (input.next === RESTABLECER_PATH || input.flow === 'recuperacion') return 'recuperacion';
  if (input.flow === 'confirmacion') return 'verificacion';
  return 'oauth';
}
