import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  authCallbackErrorCode,
  isAuthOtpType,
  otpDestination,
  safeAuthNext,
} from '@/lib/auth/callback';

/**
 * Callback de Auth. Acepta dos caminos:
 *
 * 1. `?code=` (PKCE): OAuth, recuperación y el link por defecto de Supabase.
 *    Depende del code verifier guardado en el navegador donde se pidió.
 * 2. `?token_hash=&type=email|recovery`: links del template propio. No usan
 *    PKCE, así que se pueden abrir desde cualquier dispositivo o navegador.
 *    `signup` también se acepta por compatibilidad con templates viejos.
 *
 * `next` solo acepta la pantalla de nueva contraseña. Cualquier fallo vuelve
 * al overlay con un código estable (verificacion / recuperacion / oauth) y sin
 * detalles técnicos.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const next = searchParams.get('next');
  const flow = searchParams.get('flujo');
  const providerError = searchParams.get('error');
  const providerErrorCode = searchParams.get('error_code');

  const safeNext = safeAuthNext(next);
  const errorCode = authCallbackErrorCode({ next, type, flow });

  /* Supabase puede volver con ?error=access_denied&error_code=otp_expired
   * cuando el link ya se usó o venció. No hay nada que verificar. */
  if (providerError || providerErrorCode) {
    return NextResponse.redirect(`${origin}/auth?error=${errorCode}`);
  }

  /* Camino preferido para confirmar email: token_hash (cross-device). */
  if (tokenHash) {
    if (!isAuthOtpType(type)) {
      return NextResponse.redirect(`${origin}/auth?error=${errorCode}`);
    }
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      return NextResponse.redirect(`${origin}${otpDestination(type)}`);
    }
    console.warn('[auth callback] verifyOtp:', error.message);
    return NextResponse.redirect(`${origin}/auth?error=${errorCode}`);
  }

  /* Camino PKCE: mismo navegador (OAuth, recuperación o template default). */
  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
    console.warn('[auth callback] exchangeCodeForSession:', error.message);
  }

  return NextResponse.redirect(`${origin}/auth?error=${errorCode}`);
}
