import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  Check,
  FileText,
  Link2,
  MousePointer2,
  PenTool,
  Sparkles,
} from 'lucide-react';
import PlanComparison from '@/components/home/plan-comparison';
import LegalFooter from '@/components/legal/legal-footer';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { readProPrice } from '@/lib/pricing/read';
import { formatArs } from '@/lib/payments/core';
import { BRAND_NAME } from '@/lib/brand';

export const dynamic = 'force-dynamic';

/**
 * Home pública. El visitante entiende qué hace el estudio y puede crear cuenta
 * o iniciar sesión. Un usuario con sesión vuelve directo a su editor: la Home
 * es la puerta de entrada, no una pantalla más del producto.
 */
export default async function HomePage() {
  const [supabase, priceResult] = await Promise.all([
    createSupabaseServerClient(),
    readProPrice(),
  ]);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect('/editor');

  const priceText = priceResult.ok
    ? formatArs(priceResult.price.amount, priceResult.price.currency)
    : null;
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`${BRAND_NAME} · Inicio`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-foreground/[.04] text-base font-bold text-accent">
              Y
            </span>
            <span className="hidden text-sm font-bold tracking-[.16em] text-accent sm:inline">
              {BRAND_NAME}
            </span>
          </Link>

          <nav aria-label="Secciones de la home" className="hidden items-center gap-1 md:flex">
            <a
              href="#como-funciona"
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-foreground/[.04] hover:text-foreground"
            >
              Cómo funciona
            </a>
            <a
              href="#planes"
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-foreground/[.04] hover:text-foreground"
            >
              Planes
            </a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/auth?modo=login"
              className="hidden h-10 items-center rounded-lg px-3 text-sm font-medium text-muted-strong transition hover:bg-foreground/[.04] hover:text-foreground sm:inline-flex"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/auth?modo=registro"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-sm font-bold text-[#FFF9F5] shadow-sm shadow-accent/20 transition hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Comenzar
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-line">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                'radial-gradient(circle at 78% 22%, rgba(201,122,74,.20), transparent 30%), radial-gradient(circle at 12% 82%, rgba(244,241,234,.07), transparent 28%)',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[.14]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(244,241,234,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,.16) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'linear-gradient(to bottom, black, transparent 82%)',
            }}
          />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[.07] px-3 py-1 text-[10px] font-bold uppercase tracking-[.2em] text-accent">
                <Sparkles className="h-3 w-3" aria-hidden />
                Estudio 3D para productos personalizados
              </p>

              <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Tu idea toma <span className="text-accent">forma</span> antes de producir.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-strong sm:text-lg">
                Configurá el producto, aplicá tu diseño y compartí una propuesta interactiva de
                manera rápida y sencilla. Ahorrá tiempo para forjar tu próxima idea.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/auth?modo=registro"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-base font-bold text-[#FFF9F5] shadow-sm shadow-accent/20 transition hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Crear cuenta gratis
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/auth?modo=login"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-line-strong bg-transparent px-6 text-base font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/[.06] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Iniciar sesión
                </Link>
              </div>

              <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden />
                  Plan Free para probar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden />
                  Sin tarjeta para empezar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden />
                  Enlaces con 48 h de vigencia
                </span>
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/[.06] blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/80 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-[.2em] text-muted-strong">
                      Vista de estudio
                    </span>
                  </div>
                  <span className="rounded border border-line bg-foreground/[.03] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[.14em] text-muted">
                    Tiempo real
                  </span>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-[#1C1A19]">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(244,241,234,.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,.1) 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />
                  <svg
                    viewBox="0 0 420 450"
                    role="img"
                    aria-label="Ilustración técnica de un mate con líneas de medidas y una propuesta de diseño"
                    className="relative mx-auto h-auto w-full max-w-[420px]"
                  >
                    <defs>
                      <linearGradient id="home-gourd" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="var(--accent-soft)" stopOpacity=".55" />
                        <stop offset="55%" stopColor="var(--accent)" stopOpacity=".18" />
                        <stop offset="100%" stopColor="var(--surface)" stopOpacity=".7" />
                      </linearGradient>
                      <linearGradient id="home-shine" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--foreground)" stopOpacity=".22" />
                        <stop offset="100%" stopColor="var(--foreground)" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <ellipse cx="210" cy="256" rx="98" ry="130" fill="url(#home-gourd)" />
                    <ellipse
                      cx="210"
                      cy="256"
                      rx="98"
                      ry="130"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity=".5"
                      strokeWidth="1.5"
                    />
                    <ellipse cx="210" cy="256" rx="72" ry="104" fill="url(#home-shine)" />
                    <ellipse
                      cx="210"
                      cy="140"
                      rx="58"
                      ry="17"
                      fill="#2B2927"
                      stroke="var(--accent)"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="210"
                      cy="140"
                      rx="44"
                      ry="11"
                      fill="none"
                      stroke="var(--accent-soft)"
                      strokeOpacity=".65"
                    />

                    <path
                      d="M238 132 C 260 82, 304 62, 334 76"
                      fill="none"
                      stroke="var(--foreground)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="334"
                      cy="76"
                      rx="9"
                      ry="5"
                      fill="var(--foreground)"
                      fillOpacity=".75"
                      transform="rotate(18 334 76)"
                    />

                    <g stroke="var(--accent)" strokeOpacity=".85" fill="none">
                      <path d="M165 260 Q210 225 255 260 Q210 295 165 260Z" strokeWidth="1.5" />
                      <path d="M178 260 Q210 238 242 260 Q210 282 178 260Z" strokeWidth="1" />
                      <path d="M196 260 L210 240 L224 260 L210 280Z" strokeWidth="1" />
                    </g>

                    <g stroke="var(--accent-soft)" strokeOpacity=".55" strokeWidth="1">
                      <line x1="84" y1="142" x2="84" y2="380" />
                      <line x1="78" y1="142" x2="90" y2="142" />
                      <line x1="78" y1="380" x2="90" y2="380" />
                      <line x1="120" y1="410" x2="300" y2="410" />
                      <line x1="120" y1="404" x2="120" y2="416" />
                      <line x1="300" y1="404" x2="300" y2="416" />
                    </g>

                    <g fill="var(--muted-strong)" fontFamily="var(--font-sans)" fontSize="10">
                      <text x="52" y="265" transform="rotate(-90 52 265)" textAnchor="middle">
                        Ø 90 mm
                      </text>
                      <text x="210" y="432" textAnchor="middle">
                        ALTO 130 mm
                      </text>
                      <text x="210" y="174" textAnchor="middle" fill="var(--accent)">
                        GRABADO
                      </text>
                    </g>

                    <g fill="var(--foreground)" fillOpacity=".7" fontFamily="var(--font-sans)" fontSize="9">
                      <text x="320" y="150">1 / 1</text>
                      <text x="320" y="164">DISEÑO</text>
                    </g>
                  </svg>

                  <div className="absolute left-3 top-3 rounded border border-line bg-background/70 px-2 py-1 text-[9px] font-bold uppercase tracking-[.16em] text-muted-strong backdrop-blur">
                    Vista 3D
                  </div>
                  <div className="absolute bottom-3 right-3 rounded border border-accent/30 bg-accent/10 px-2 py-1 text-[9px] font-bold uppercase tracking-[.16em] text-accent backdrop-blur">
                    Enlace 48 h
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    ['Catálogo', 'Múltiples modelos y categorías'],
                    ['Salida', 'PNG / PDF · PRO'],
                    ['Cliente', 'Aprueba o comenta'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg border border-line bg-foreground/[.02] px-2 py-2">
                      <p className="text-[9px] font-bold uppercase tracking-[.16em] text-muted">{label}</p>
                      <p className="mt-1 text-[10px] font-semibold text-foreground/90">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-panel-soft/35">
          <div className="mx-auto grid max-w-7xl gap-px px-4 py-0 sm:grid-cols-3">
            {[
              ['01', 'Diseñá en 3D', 'Producto, medidas, color y grabado en una misma vista.'],
              ['02', 'Revisá la ficha', 'La grilla técnica se arma con los datos reales de tu diseño.'],
              ['03', 'Compartí el enlace', 'Tu cliente abre la propuesta desde el celular, sin instalar nada.'],
            ].map(([number, title, body]) => (
              <div key={number} className="flex gap-4 border-line px-1 py-6 sm:border-l sm:px-6 first:border-l-0">
                <span className="font-display text-2xl leading-none text-accent/70">{number}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-accent">
                  Cómo funciona
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                  Del archivo a la aprobación, sin idas y vueltas.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-strong">
                El taller trabaja en el editor. El cliente recibe una propuesta clara y responde
                desde el mismo enlace.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: MousePointer2,
                  step: 'Paso 1',
                  title: 'Elegí la pieza y configurala',
                  body: 'Seleccioná el producto del catálogo, ajustá medidas, terminaciones y color. El modelo se actualiza en tiempo real.',
                },
                {
                  icon: PenTool,
                  step: 'Paso 2',
                  title: 'Aplicá tu diseño',
                  body: 'Cargá tu arte, ajustá escala, rotación y espejo, y revisá cada detalle antes de compartir.',
                },
                {
                  icon: Link2,
                  step: 'Paso 3',
                  title: 'Compartí y recibí la respuesta',
                  body: 'Generá un enlace único para compartir tu idea. Cuando se apruebe o deje una observación, recibís la notificación directo en tu correo sin necesidad de estar pendiente.',
                },
              ].map(({ icon: Icon, step, title, body }) => (
                <article key={step} className="rounded-2xl border border-line bg-panel p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/[.07] text-accent">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[.18em] text-muted">
                      {step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-strong">{body}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-surface px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    La ficha técnica y la propuesta salen del mismo diseño.
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Sin volver a cargar datos ni rearmar la propuesta a mano.
                  </p>
                </div>
              </div>
              <Link
                href="/auth?modo=registro"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Probar el editor
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <PlanComparison priceText={priceText} />

        <section className="border-b border-line">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
            <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-accent/[.06] px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
              />
              <div className="relative max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-accent">
                  Tu próximo diseño empieza acá
                </p>
                <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-foreground sm:text-4xl">
                  Mostralo antes de fabricarlo.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-strong">
                  Creá tu cuenta gratis, armá la propuesta y compartila con tu cliente.
                </p>
              </div>
              <div className="relative mt-6 flex flex-col gap-2 sm:flex-row lg:mt-0 lg:shrink-0">
                <Link
                  href="/auth?modo=registro"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-bold text-[#FFF9F5] transition hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Crear cuenta gratis
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/auth?modo=login"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-line-strong px-5 text-base font-semibold text-foreground transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Iniciar sesión
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${BRAND_NAME} · Inicio`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-foreground/[.04] text-sm font-bold text-accent">
                Y
              </span>
              <span className="text-sm font-semibold text-foreground">{BRAND_NAME}</span>
            </Link>
            <p className="text-xs text-muted">
              Estudio 3D + fichas técnicas + propuestas interactivas
            </p>
          </div>
          <LegalFooter variant="compact" className="mt-5 border-line/60" />
          <p className="mt-5 text-center text-[11px] text-muted-soft">
            © {year} {BRAND_NAME}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}
