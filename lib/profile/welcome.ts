/* ============================================================================
 * BIENVENIDA DE PERFIL — lógica pura
 * ----------------------------------------------------------------------------
 * Regla del titular (dic-2026): recomendar completar el nombre comercial para
 * que los enlaces públicos queden firmados con el nombre del taller.
 *
 *   · Cuenta NUEVA (creada hace ≤ 7 días) y sin nombre comercial ⇒ modal de
 *     bienvenida + banner de respaldo.
 *   · Cuenta EXISTENTE sin nombre comercial ⇒ solo banner no bloqueante.
 *   · “Ahora no” posterga el aviso 7 días (localStorage por usuario/dispositivo).
 *   · Completar `brand_name` oculta el aviso de inmediato.
 *
 * Módulo PURO: la UI y los tests comparten las mismas cuentas. No toca DB ni
 * localStorage; el componente client se encarga de la persistencia.
 * ============================================================================ */

const DAY_MS = 86_400_000;

/** Ventana de “cuenta nueva” para mostrar el modal de bienvenida. */
export const PROFILE_WELCOME_NEW_ACCOUNT_MS = 7 * DAY_MS;
/** Postergación de “Ahora no”: el aviso vuelve a los 7 días. */
export const PROFILE_WELCOME_POSTPONE_MS = 7 * DAY_MS;
/** Prefijo del descarte en localStorage (v2: timestamps, no booleano). */
export const PROFILE_WELCOME_STORAGE_PREFIX = 'yunque:profile-welcome:v2';

/** Clave de localStorage por usuario (el descarte no se mezcla entre cuentas). */
export function profileWelcomeStorageKey(userId: string): string {
  return `${PROFILE_WELCOME_STORAGE_PREFIX}:${userId}`;
}

/**
 * ¿La cuenta se creó dentro de la ventana de bienvenida? Si la fecha falta o
 * es inválida se considera existente: el modal solo aparece con dato seguro.
 */
export function isNewProfileAccount(
  createdAt: string | null | undefined,
  nowMs: number,
): boolean {
  if (!createdAt) return false;
  const createdMs = Date.parse(createdAt);
  if (!Number.isFinite(createdMs)) return false;
  const age = nowMs - createdMs;
  return age >= 0 && age < PROFILE_WELCOME_NEW_ACCOUNT_MS;
}

/**
 * ¿El aviso sigue postergado? El valor guardado es el epoch ms del descarte.
 * Un valor viejo/inválido (incluido el `'1'` de la v1) no posterga nada.
 */
export function isProfileWelcomePostponed(
  stored: string | null | undefined,
  nowMs: number,
): boolean {
  if (!stored) return false;
  const dismissedAt = Number(stored);
  if (!Number.isFinite(dismissedAt) || dismissedAt <= 0) return false;
  const age = nowMs - dismissedAt;
  return age >= 0 && age < PROFILE_WELCOME_POSTPONE_MS;
}
