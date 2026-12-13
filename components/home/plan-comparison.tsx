import Link from 'next/link';
import { ArrowRight, Check, Minus } from 'lucide-react';
import PlanBadge from '@/components/plans/plan-badge';
import {
  FREE_LINKS_COPY,
  PLAN_FEATURES,
  PLAN_INCLUDES,
  PLAN_EXCLUDES,
  PRO_LINKS_COPY,
} from '@/lib/plans/presentation';

/**
 * Comparativa pública FREE vs PRO. El precio llega resuelto desde el server
 * (`pricing_config`); si no está disponible, se evita inventar un monto.
 */
export default function PlanComparison({ priceText }: { priceText: string | null }) {
  return (
    <section id="planes" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-accent">
            Planes
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Empezá gratis. Pasate a PRO cuando necesites escalar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-strong">
            El editor completo y el catálogo actual están en ambos planes. La diferencia está en
            cómo compartís y en los outputs que entregás.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-line bg-panel p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <PlanBadge plan="free" />
                <h3 className="mt-3 text-xl font-semibold text-foreground">Para probar el estudio</h3>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold tracking-tight text-foreground">$0</p>
                <p className="text-xs text-muted">sin costo</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-strong">
              Diseñá, guardá y compartí tus primeras propuestas. Los renders y el visor llevan la
              marca de agua de la plataforma.
            </p>

            <ul className="mt-5 space-y-2.5">
              {PLAN_INCLUDES.free.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                  {item}
                </li>
              ))}
              {PLAN_EXCLUDES.free.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-soft" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/auth?modo=registro"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 text-base font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/[.06] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Crear cuenta gratis
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-2xl border border-accent/35 bg-accent/[.06] p-6 shadow-[0_30px_80px_-60px_rgba(201,122,74,.7)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
            />
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <PlanBadge plan="pro" />
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  Para entregar sin marca de agua
                </h3>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {priceText ?? '—'}
                </p>
                <p className="text-xs text-muted">
                  {priceText ? 'por mes' : 'precio en el checkout'}
                </p>
              </div>
            </div>

            <p className="relative mt-4 text-sm leading-relaxed text-muted-strong">
              Más enlaces activos, outputs limpios y tu logo en cada ficha. La vigencia de 48 h por
              enlace se mantiene igual.
            </p>
            <p className="relative mt-2 text-xs leading-relaxed text-muted">
              El alta de PRO se completa desde Perfil, después de crear la cuenta.
            </p>

            <ul className="relative mt-5 space-y-2.5">
              {PLAN_INCLUDES.pro.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/auth?modo=registro"
              className="relative mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-bold text-[#FFF9F5] shadow-sm shadow-accent/20 transition hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Crear cuenta gratis
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </article>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-3 border-b border-line bg-foreground/[.03] px-4 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-muted sm:px-5">
            <span>Qué incluye</span>
            <span>Free</span>
            <span className="text-accent">PRO</span>
          </div>
          {PLAN_FEATURES.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[1.35fr_1fr_1fr] gap-3 border-b border-line/60 px-4 py-3 text-xs last:border-b-0 sm:px-5 sm:text-sm"
            >
              <span className="leading-relaxed text-muted-strong">{row.label}</span>
              <span className="leading-relaxed text-muted">{row.free}</span>
              <span className="leading-relaxed font-semibold text-foreground">{row.pro}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
          Hoy todos los productos del catálogo están disponibles en ambos planes: PRO no agrega
          productos exclusivos por ahora. El Plan Free incluye {FREE_LINKS_COPY}; PRO suma{' '}
          {PRO_LINKS_COPY.toLowerCase()}. La vigencia de cada enlace es de 48 h en los dos planes.
        </p>
      </div>
    </section>
  );
}
