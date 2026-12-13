/* ============================================================================
 * LECTURA DEL PRECIO PRO — server-only
 * ----------------------------------------------------------------------------
 * `pricing_config` es la fuente única del monto (spec_pagos R3). La Home
 * pública y /api/config/pricing comparten esta lectura para no duplicar la
 * consulta ni hardcodear el precio en el marketing.
 * ============================================================================ */

import {
  createSupabaseServiceClient,
  hasServiceCredentials,
} from '@/lib/supabase/service';

export interface ProPrice {
  amount: number;
  currency: string;
  updatedAt: string;
}

export type ProPriceResult =
  | { ok: true; price: ProPrice }
  | {
      ok: false;
      reason: 'BACKEND_NOT_CONFIGURED' | 'PRICING_READ_FAILED' | 'PRECIO_NO_CONFIGURADO';
    };

/**
 * Fail-soft para la Home: si el backend no está configurado o la fila falta,
 * devuelve un resultado tipado y la página sigue renderizando sin monto.
 */
export async function readProPrice(): Promise<ProPriceResult> {
  if (!hasServiceCredentials()) {
    return { ok: false, reason: 'BACKEND_NOT_CONFIGURED' };
  }

  try {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from('pricing_config')
      .select('key, amount, currency, updated_at')
      .eq('key', 'pro_monthly_ars')
      .maybeSingle();

    if (error) {
      console.error('pricing_config read error:', error.message);
      return { ok: false, reason: 'PRICING_READ_FAILED' };
    }
    if (!data) {
      return { ok: false, reason: 'PRECIO_NO_CONFIGURADO' };
    }

    const amount = Number(data.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      console.error('pricing_config amount inválido:', data.amount);
      return { ok: false, reason: 'PRICING_READ_FAILED' };
    }

    return {
      ok: true,
      price: {
        amount,
        currency: data.currency ?? 'ARS',
        updatedAt: String(data.updated_at),
      },
    };
  } catch (err) {
    console.error('pricing read error:', err);
    return { ok: false, reason: 'PRICING_READ_FAILED' };
  }
}
