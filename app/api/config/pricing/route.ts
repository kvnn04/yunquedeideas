import { NextResponse } from 'next/server';
import { readProPrice } from '@/lib/pricing/read';

export const dynamic = 'force-dynamic';

/**
 * GET /api/config/pricing
 * Precio del plan leído SIEMPRE del backend (pricing_config, spec_pagos R3):
 * la UI lo imprime tal cual, sin hardcodear montos. La consulta vive en
 * `lib/pricing/read.ts`, compartida con la Home pública.
 */
export async function GET() {
  const result = await readProPrice();

  if (!result.ok) {
    if (result.reason === 'BACKEND_NOT_CONFIGURED') {
      return NextResponse.json({ error: result.reason }, { status: 503 });
    }
    if (result.reason === 'PRECIO_NO_CONFIGURADO') {
      return NextResponse.json({ error: result.reason }, { status: 404 });
    }
    return NextResponse.json({ error: result.reason }, { status: 500 });
  }

  return NextResponse.json({
    key: 'pro_monthly_ars',
    amount: result.price.amount,
    currency: result.price.currency,
    updatedAt: result.price.updatedAt,
  });
}
