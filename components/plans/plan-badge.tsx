import { cn } from '@/lib/cn';
import type { Plan } from '@/lib/permissions';
import { PLAN_LABEL, PLAN_SHORT_LABEL } from '@/lib/plans/presentation';

/**
 * Chip de plan vigente. No decide permisos: solo hace visible el estado que
 * ya resolvió el servidor. `compact` se usa en el header; la etiqueta completa
 * queda para el resumen de Perfil.
 */
export default function PlanBadge({
  plan,
  compact = false,
  className,
}: {
  plan: Plan;
  compact?: boolean;
  className?: string;
}) {
  const label = compact ? PLAN_SHORT_LABEL[plan] : PLAN_LABEL[plan];

  return (
    <span
      aria-label={PLAN_LABEL[plan]}
      className={cn(
        'inline-flex shrink-0 items-center rounded-md border px-2 py-1 text-[10px] font-bold uppercase tracking-[.14em]',
        plan === 'free' && 'border-line bg-foreground/[.04] text-muted-strong',
        plan === 'pro' && 'border-accent/40 bg-accent/10 text-accent',
        plan === 'pro_grace' && 'border-warning/40 bg-warning/10 text-warning',
        className,
      )}
    >
      {label}
    </span>
  );
}
