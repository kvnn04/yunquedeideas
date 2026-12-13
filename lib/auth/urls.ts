/**
 * URLs de retorno de Supabase Auth. Solo se usan desde componentes cliente
 * (leen `window.location.origin`).
 */

import { canonicalSiteOrigin } from '@/lib/http/origin';
import type { AuthCallbackFlow } from '@/lib/auth/callback';

export { RESTABLECER_PATH } from '@/lib/auth/paths';

/**
 * Callback PKCE / token_hash; `next` permite volver a la pantalla de nueva
 * contraseña y `flow` le dice al callback qué mensaje mostrar si el link vence.
 */
export function authCallbackUrl(next?: string, flow?: AuthCallbackFlow): string {
  const base = `${canonicalSiteOrigin(window.location.origin)}/auth/callback`;
  const params = new URLSearchParams();
  if (next) params.set('next', next);
  if (flow) params.set('flujo', flow);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}
