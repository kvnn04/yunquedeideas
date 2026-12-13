/* ============================================================================
 * PRESENTACIÓN DE PLANES — fuente única para Home, Perfil y Paywall
 * ----------------------------------------------------------------------------
 * La matriz de permisos vive en `lib/permissions.ts` y los topes reales en
 * `lib/links/retention.ts`. Este módulo NO define reglas de negocio: solo
 * compone los textos visibles a partir de esas constantes para que la UI no
 * prometa límites distintos a los que aplica el servidor.
 *
 * Decisión vigente (dic-2026): el catálogo actual no tiene productos con
 * `pro: true`; por eso no se anuncia “catálogo exclusivo PRO”.
 * ============================================================================ */

import type { Plan } from '@/lib/permissions';
import {
  FREE_ACTIVE_LINKS_LIMIT,
  FREE_MONTHLY_LINKS_LIMIT,
  PRO_ACTIVE_LINKS_LIMIT,
  PRO_MONTHLY_LINKS_LIMIT,
} from '@/lib/links/retention';

/** Etiqueta completa para menús y resúmenes. */
export const PLAN_LABEL: Record<Plan, string> = {
  free: 'Plan Free',
  pro: 'Plan PRO',
  pro_grace: 'Plan PRO · pago pendiente',
};

/** Etiqueta corta para chips compactos del header. */
export const PLAN_SHORT_LABEL: Record<Plan, string> = {
  free: 'Free',
  pro: 'PRO',
  pro_grace: 'PRO',
};

/** Topes reales, expresados una sola vez para toda la UI. */
export const PLAN_LIMITS = {
  free: {
    activeLinks: FREE_ACTIVE_LINKS_LIMIT,
    monthlyLinks: FREE_MONTHLY_LINKS_LIMIT,
  },
  pro: {
    activeLinks: PRO_ACTIVE_LINKS_LIMIT,
    monthlyLinks: PRO_MONTHLY_LINKS_LIMIT,
  },
} as const;

export const LINK_VALIDITY_COPY = '48 h';
export const FREE_LINKS_COPY = `${FREE_ACTIVE_LINKS_LIMIT} enlaces activos a la vez y ${FREE_MONTHLY_LINKS_LIMIT} por mes calendario`;
export const PRO_LINKS_COPY = `Hasta ${PRO_ACTIVE_LINKS_LIMIT} enlaces activos a la vez y ${PRO_MONTHLY_LINKS_LIMIT} por mes calendario`;
export const PRO_LINK_BENEFIT = `Hasta ${PRO_ACTIVE_LINKS_LIMIT} enlaces activos a la vez y ${PRO_MONTHLY_LINKS_LIMIT} por mes calendario (Free: ${FREE_ACTIVE_LINKS_LIMIT} activos / ${FREE_MONTHLY_LINKS_LIMIT} por mes calendario)`;

export interface PlanFeatureRow {
  label: string;
  free: string;
  pro: string;
}

/** Filas de la comparativa pública (Home). */
export const PLAN_FEATURES: readonly PlanFeatureRow[] = [
  {
    label: 'Editor 3D y catálogo actual',
    free: 'Sí',
    pro: 'Sí',
  },
  {
    label: 'Colores, medidas y diseño',
    free: 'Sí',
    pro: 'Sí',
  },
  {
    label: 'Guardar proyectos y ver Ficha Técnica',
    free: 'Sí',
    pro: 'Sí',
  },
  {
    label: 'Enlaces comerciales',
    free: `${FREE_ACTIVE_LINKS_LIMIT} activos a la vez · ${FREE_MONTHLY_LINKS_LIMIT}/mes`,
    pro: `${PRO_ACTIVE_LINKS_LIMIT} activos a la vez · ${PRO_MONTHLY_LINKS_LIMIT}/mes`,
  },
  {
    label: 'Vigencia del enlace público',
    free: LINK_VALIDITY_COPY,
    pro: LINK_VALIDITY_COPY,
  },
  {
    label: 'Marca de agua en renders y visor',
    free: 'Sí',
    pro: 'No',
  },
  {
    label: 'Foto HD / Ficha PNG / PDF',
    free: 'No',
    pro: 'Sí',
  },
  {
    label: 'Logo del taller en outputs',
    free: 'No',
    pro: 'Sí',
  },
];

export const PLAN_INCLUDES: Record<'free' | 'pro', readonly string[]> = {
  free: [
    'Editor 3D con el catálogo actual',
    FREE_LINKS_COPY,
    `Vigencia de ${LINK_VALIDITY_COPY} por enlace`,
    'Ficha Técnica visible en el editor',
  ],
  pro: [
    'Editor 3D con el catálogo actual',
    PRO_LINKS_COPY,
    `Vigencia de ${LINK_VALIDITY_COPY} por enlace`,
    'Foto HD y Ficha PNG / PDF',
    'Renders sin marca de agua',
    'Logo del taller en outputs',
  ],
};

export const PLAN_EXCLUDES: Record<'free' | 'pro', readonly string[]> = {
  free: [
    'Foto HD / Ficha PNG / PDF',
    'Renders sin marca de agua',
    'Logo del taller en outputs',
  ],
  pro: [],
};

export function planTier(plan: Plan): 'free' | 'pro' {
  return plan === 'free' ? 'free' : 'pro';
}

export function planIncludes(plan: Plan): readonly string[] {
  return PLAN_INCLUDES[planTier(plan)];
}

export function planExcludes(plan: Plan): readonly string[] {
  return PLAN_EXCLUDES[planTier(plan)];
}
