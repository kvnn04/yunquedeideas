import { describe, expect, it } from 'vitest';
import {
  FREE_ACTIVE_LINKS_LIMIT,
  FREE_MONTHLY_LINKS_LIMIT,
  PRO_ACTIVE_LINKS_LIMIT,
  PRO_MONTHLY_LINKS_LIMIT,
} from '@/lib/links/retention';
import {
  FREE_LINKS_COPY,
  PLAN_EXCLUDES,
  PLAN_FEATURES,
  PLAN_INCLUDES,
  PLAN_LIMITS,
  PRO_LINK_BENEFIT,
  PRO_LINKS_COPY,
  planExcludes,
  planIncludes,
  planTier,
} from '@/lib/plans/presentation';

/**
 * La UI no puede prometer límites distintos a los que aplica el servidor.
 * Si cambian las constantes de retención, estos textos deben acompañar.
 */
describe('presentación de planes', () => {
  it('los topes visibles salen de las constantes reales', () => {
    expect(FREE_LINKS_COPY).toContain(String(FREE_ACTIVE_LINKS_LIMIT));
    expect(FREE_LINKS_COPY).toContain(String(FREE_MONTHLY_LINKS_LIMIT));
    expect(FREE_LINKS_COPY).toContain('a la vez');
    expect(PRO_LINKS_COPY).toContain(String(PRO_ACTIVE_LINKS_LIMIT));
    expect(PRO_LINKS_COPY).toContain(String(PRO_MONTHLY_LINKS_LIMIT));
    expect(PRO_LINKS_COPY).toContain('por mes calendario');
    expect(PRO_LINKS_COPY).not.toContain('sin cupo mensual');
    expect(PRO_LINK_BENEFIT).toContain(String(PRO_ACTIVE_LINKS_LIMIT));
    expect(PRO_LINK_BENEFIT).toContain(String(PRO_MONTHLY_LINKS_LIMIT));
    expect(PRO_LINK_BENEFIT).toContain(String(FREE_ACTIVE_LINKS_LIMIT));
    expect(PRO_LINK_BENEFIT).toContain(String(FREE_MONTHLY_LINKS_LIMIT));
    expect(PRO_LINK_BENEFIT).not.toContain('sin cupo mensual');

    expect(PLAN_LIMITS.pro.activeLinks).toBe(PRO_ACTIVE_LINKS_LIMIT);
    expect(PLAN_LIMITS.pro.monthlyLinks).toBe(PRO_MONTHLY_LINKS_LIMIT);

    const linksRow = PLAN_FEATURES.find((row) => row.label === 'Enlaces comerciales');
    expect(linksRow?.free).toContain(String(FREE_ACTIVE_LINKS_LIMIT));
    expect(linksRow?.free).toContain(String(FREE_MONTHLY_LINKS_LIMIT));
    expect(linksRow?.pro).toContain(String(PRO_ACTIVE_LINKS_LIMIT));
    expect(linksRow?.pro).toContain(String(PRO_MONTHLY_LINKS_LIMIT));
    expect(linksRow?.pro).not.toContain('sin cupo mensual');
  });

  it('FREE declara lo que no incluye y PRO lo incluye', () => {
    expect(PLAN_INCLUDES.free.length).toBeGreaterThan(0);
    expect(PLAN_EXCLUDES.free).toContain('Foto HD / Ficha PNG / PDF');
    expect(PLAN_EXCLUDES.free).toContain('Logo del taller en outputs');
    expect(planExcludes('free')).toBe(PLAN_EXCLUDES.free);
    expect(planIncludes('free')).toBe(PLAN_INCLUDES.free);
  });

  it('la gracia conserva la presentación PRO', () => {
    expect(planTier('pro_grace')).toBe('pro');
    expect(planIncludes('pro_grace')).toBe(PLAN_INCLUDES.pro);
    expect(planExcludes('pro_grace')).toEqual([]);
  });

  it('no se anuncia catálogo exclusivo PRO mientras todos los productos sean free', () => {
    const copy = PLAN_FEATURES.map((row) => `${row.label} ${row.free} ${row.pro}`).join(' ');
    expect(copy.toLowerCase()).not.toContain('exclusiv');
  });
});
