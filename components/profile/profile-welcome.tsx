'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Camera, MessageCircle, UserRound, X } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import {
  isNewProfileAccount,
  isProfileWelcomePostponed,
  profileWelcomeStorageKey,
} from '@/lib/profile/welcome';
import { useDialogFocus } from '@/lib/ui/use-dialog-focus';

type View = 'loading' | 'modal' | 'banner' | 'hidden';

const PROFILE_LINK = '/perfil#nombre-comercial';

/**
 * Bienvenida de perfil — dos intensidades para el mismo objetivo:
 *   · Cuenta nueva sin nombre comercial ⇒ modal de bienvenida (una vez).
 *   · Cuenta existente sin nombre comercial ⇒ banner no bloqueante.
 * “Ahora no” posterga 7 días; completar `brand_name` oculta todo de inmediato.
 * El estado vive en localStorage por usuario/dispositivo (migración no hace
 * falta: la antigüedad de la cuenta define si corresponde el modal).
 */
export default function ProfileWelcome({
  userId,
  brandName,
  createdAt,
}: {
  userId: string;
  brandName: string | null | undefined;
  /** `users.created_at` (ISO). Define si la cuenta es “nueva”. */
  createdAt: string | null | undefined;
}) {
  const storageKey = profileWelcomeStorageKey(userId);
  const [view, setView] = useState<View>('loading');

  useEffect(() => {
    if (brandName?.trim()) {
      setView('hidden');
      return;
    }

    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(storageKey);
    } catch {
      // Storage bloqueado: se muestra el aviso igual, sin romper el editor.
      stored = null;
    }

    const nowMs = Date.now();
    if (isProfileWelcomePostponed(stored, nowMs)) {
      setView('hidden');
      return;
    }

    setView(isNewProfileAccount(createdAt, nowMs) ? 'modal' : 'banner');
  }, [brandName, createdAt, storageKey]);

  function postpone() {
    try {
      window.localStorage.setItem(storageKey, String(Date.now()));
    } catch {
      // Si no se puede persistir, se oculta en esta sesión igual.
    }
    setView('hidden');
  }

  const open = view === 'modal';
  const dialogRef = useDialogFocus<HTMLDivElement>(open, postpone);

  if (view === 'loading' || view === 'hidden') return null;

  if (open) {
    return (
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm outline-none"
        onClick={(e) => {
          if (e.target === e.currentTarget) postpone();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-welcome-title"
        aria-describedby="profile-welcome-desc"
      >
        <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-accent/30 bg-panel p-6 shadow-2xl shadow-black/50">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-accent">
                Primeros pasos
              </p>
              <h2
                id="profile-welcome-title"
                className="mt-1.5 font-display text-2xl leading-tight text-foreground"
              >
                Que tus enlaces lleven tu nombre
              </h2>
            </div>
            <button
              type="button"
              onClick={postpone}
              aria-label="Cerrar aviso de perfil"
              className="rounded-md p-1 text-muted-soft transition hover:bg-foreground/[.05] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <p
            id="profile-welcome-desc"
            className="mt-3 text-base leading-relaxed text-foreground/90"
          >
            Completá el nombre comercial antes de compartir tu primera propuesta. Es el dato que
            firma tus enlaces, fichas y propuestas públicas.
          </p>

          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-2.5">
              <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-foreground">Nombre comercial</p>
                <p className="text-xs leading-relaxed text-muted">
                  Es el nombre que ven tus clientes en el enlace y en la ficha.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Camera className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-foreground">Logo del taller (opcional)</p>
                <p className="text-xs leading-relaxed text-muted">
                  Para la cabecera de tus outputs. En el editor lo ves siempre.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-foreground">WhatsApp (opcional)</p>
                <p className="text-xs leading-relaxed text-muted">
                  Agrega un botón de contacto en la ficha que recibe tu cliente.
                </p>
              </div>
            </li>
          </ul>

          <p className="mt-4 rounded-lg border border-line bg-surface px-3 py-2.5 text-xs leading-relaxed text-muted">
            Si lo dejás vacío, usamos el nombre de tu cuenta. Podés cambiarlo cuando quieras desde
            Perfil.
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link
              href={PROFILE_LINK}
              onClick={postpone}
              className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'flex-1')}
            >
              Completar mi perfil
            </Link>
            <Button variant="outline" size="lg" onClick={postpone} className="flex-1">
              Ahora no
            </Button>
          </div>
        </div>
      </div>
    );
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
            Completá el{' '}
            <span className="font-semibold text-foreground">nombre comercial</span> de tu taller
            para que tus enlaces y propuestas aparezcan firmados con tu nombre. El logo y el
            WhatsApp son opcionales.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
          <Link
            href={PROFILE_LINK}
            onClick={postpone}
            className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'h-8 px-3 text-xs')}
          >
            Completar perfil
          </Link>
          <button
            type="button"
            onClick={postpone}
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
