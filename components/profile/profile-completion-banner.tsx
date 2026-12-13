'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { UserRound, X } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';

/**
 * Aviso NO bloqueante para completar la marca del taller. Se dispara solo con
 * `brandName` vacío: el WhatsApp es opcional (las notificaciones al taller van
 * por email). El descarte vive en localStorage y es por usuario/dispositivo.
 */
export default function ProfileCompletionBanner({
  userId,
  brandName,
}: {
  userId: string;
  brandName: string | null | undefined;
}) {
  const storageKey = `yunque:profile-banner-dismissed:v1:${userId}`;
  const [dismissed, setDismissed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    try {
      setDismissed(window.localStorage.getItem(storageKey) === '1');
    } catch {
      // Storage bloqueado: el aviso sigue visible, sin romper el editor.
      setDismissed(false);
    } finally {
      setReady(true);
    }
  }, [storageKey]);

  if (!ready || dismissed || brandName?.trim()) return null;

  function dismiss() {
    try {
      window.localStorage.setItem(storageKey, '1');
    } catch {
      // Si no se puede persistir, se oculta en esta sesión igual.
    }
    setDismissed(true);
  }

  return (
    <div className="mx-auto mt-4 w-full max-w-[1440px] px-3 sm:px-5">
      <div
        role="status"
        className="flex flex-col gap-3 rounded-xl border border-accent/30 bg-accent/[.07] px-3.5 py-3 text-xs leading-relaxed text-foreground/90 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-2.5">
          <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          <p>
            Completá los datos de tu marca en Perfil para que tus enlaces y propuestas públicas
            aparezcan firmados con tu nombre.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
          <Link
            href="/perfil"
            className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'h-8 px-3 text-xs')}
          >
            Completar perfil
          </Link>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Cerrar aviso de perfil"
            title="Cerrar aviso"
            className="rounded-md p-1 text-muted transition hover:bg-foreground/[.05] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
