/* ============================================================================
 * CUPO MENSUAL DE LINKS POR PLAN — server-only (service-role)
 * ----------------------------------------------------------------------------
 * Regla del titular (dic-2026):
 *   · FREE: 2 links activos a la vez + 10 por mes calendario.
 *   · PRO y `pro_grace`: 10 activos + 80 por mes calendario.
 *   · El mes es calendario argentino (America/Argentina/Buenos_Aires).
 *
 * El contador FREE conserva las columnas/RPC legacy de la migración 0019
 * (`users.free_links_month_*`) para no resetear su consumo. Los planes pagados
 * usan la tabla genérica `user_monthly_link_usage` y las RPC
 * `consume_plan_link_quota` / `refund_plan_link_quota` (migración 0022). Así,
 * sumar un plan nuevo no exige SQL nuevo: alcanza con sus topes en
 * `lib/links/retention.ts`.
 *
 * La reserva es ATÓMICA; borrar un link NO devuelve cupo mensual. Si el
 * INSERT posterior falla, se reintegra best-effort. FAIL-CLOSED: si la
 * migración/RPC no está disponible, el caller NO publica.
 * ============================================================================ */

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Plan } from '@/lib/permissions';
import {
  FREE_MONTHLY_LINKS_LIMIT,
  freeLinkUsageFromRow,
  linkQuotaTierFor,
  monthlyLinkUsageFromRow,
  monthlyLinksLimitFor,
  monthKeyArgentina,
  type MonthlyLinkUsage,
} from './retention';

interface PlanUsageRow {
  month_key?: string | null;
  count?: number | string | null;
}

export interface ConsumeMonthlyQuotaResult {
  allowed: boolean;
  monthKey: string;
  used: number;
}

/** Lee y normaliza el contador del plan vigente al mes calendario actual. */
export async function readMonthlyLinkUsage(
  service: SupabaseClient,
  userId: string,
  plan: Plan,
  now: Date = new Date(),
): Promise<MonthlyLinkUsage | null> {
  if (linkQuotaTierFor(plan) === 'free') {
    const { data, error } = await service
      .from('users')
      .select('free_links_month_key, free_links_month_count')
      .eq('id', userId)
      .maybeSingle<{
        free_links_month_key?: string | null;
        free_links_month_count?: number | string | null;
      }>();
    if (error) {
      console.error('[monthly links quota read]:', error.message);
      return null;
    }
    return freeLinkUsageFromRow(data ?? {}, now);
  }

  const tier = linkQuotaTierFor(plan);
  const monthKey = monthKeyArgentina(now);
  const { data, error } = await service
    .from('user_monthly_link_usage')
    .select('month_key, count')
    .eq('user_id', userId)
    .eq('plan_tier', tier)
    .eq('month_key', monthKey)
    .maybeSingle<PlanUsageRow>();
  if (error) {
    console.error('[monthly links quota read]:', error.message);
    return null;
  }
  return monthlyLinkUsageFromRow(data, monthlyLinksLimitFor(plan), now);
}

/**
 * Reserva atómica de un link del plan. Devuelve `null` cuando no hay verdad
 * (RPC/migración caída): el caller responde 503 y no publica.
 */
export async function consumeMonthlyLinkQuota(
  service: SupabaseClient,
  userId: string,
  plan: Plan,
  monthKey: string,
): Promise<ConsumeMonthlyQuotaResult | null> {
  const tier = linkQuotaTierFor(plan);

  if (tier === 'free') {
    const { data, error } = await service.rpc('consume_free_link_quota', {
      p_user_id: userId,
      p_month: monthKey,
      p_limit: FREE_MONTHLY_LINKS_LIMIT,
    });
    if (error) {
      console.error('[monthly links quota consume]:', error.message);
      return null;
    }
    return parseConsumeResponse(data, monthKey);
  }

  const { data, error } = await service.rpc('consume_plan_link_quota', {
    p_user_id: userId,
    p_plan_tier: tier,
    p_month_key: monthKey,
    p_limit: monthlyLinksLimitFor(plan),
  });
  if (error) {
    console.error('[monthly links quota consume]:', error.message);
    return null;
  }
  return parseConsumeResponse(data, monthKey);
}

/** Devuelve el cupo reservado si el INSERT del link falla (best-effort). */
export async function releaseMonthlyLinkQuota(
  service: SupabaseClient,
  userId: string,
  plan: Plan,
  monthKey: string,
): Promise<void> {
  const tier = linkQuotaTierFor(plan);

  if (tier === 'free') {
    const { error } = await service.rpc('refund_free_link_quota', {
      p_user_id: userId,
      p_month: monthKey,
    });
    if (error) console.error('[monthly links quota refund]:', error.message);
    return;
  }

  const { error } = await service.rpc('refund_plan_link_quota', {
    p_user_id: userId,
    p_plan_tier: tier,
    p_month_key: monthKey,
  });
  if (error) console.error('[monthly links quota refund]:', error.message);
}

/** PostgREST devuelve un array para funciones `returns table`. */
function parseConsumeResponse(
  data: unknown,
  fallbackMonth: string,
): ConsumeMonthlyQuotaResult | null {
  const raw = (Array.isArray(data) ? data[0] : data) as
    | { allowed?: unknown; month_key?: unknown; used?: unknown }
    | null;
  if (!raw || typeof raw.allowed !== 'boolean') {
    console.error('[monthly links quota consume]: respuesta inválida');
    return null;
  }
  const used =
    typeof raw.used === 'number' && Number.isFinite(raw.used) && raw.used > 0
      ? Math.floor(raw.used)
      : 0;
  return {
    allowed: raw.allowed,
    monthKey: typeof raw.month_key === 'string' ? raw.month_key : fallbackMonth,
    used,
  };
}
