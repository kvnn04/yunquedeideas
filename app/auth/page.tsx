import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import AuthOverlay from '@/components/auth/auth-overlay';

/**
 * Auth Overlay página completa (spec_autenticación §4).
 * Con sesión activa ya no tiene sentido: el middleware ya envía a /editor;
 * el guard server-side es defensa en profundidad por si entra directo.
 *
 * `?cuenta=eliminada|inhabilitada` — mensajes neutros del cierre de cuenta
 * (R8 spec registro: borrado de la cuenta nunca revela datos internos).
 */
export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ cuenta?: string; error?: string; modo?: string }>;
}) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect('/editor');

  const { cuenta, error, modo } = await searchParams;
  const banner =
    cuenta === 'eliminada'
      ? 'Cuenta enviada a eliminación. Tus datos se purgan a los 30 días — escribinos desde este email si querés restaurar.'
      : cuenta === 'inhabilitada'
        ? 'Esta cuenta no está disponible. Si creés que es un error, contactá a soporte.'
        : error === 'verificacion'
          ? 'El link para confirmar tu email venció o no es válido. Iniciá sesión con tu email y contraseña para pedir uno nuevo.'
          : error === 'recuperacion'
            ? 'El link para restablecer la contraseña venció o no es válido. Pedí uno nuevo desde acá.'
            : error === 'oauth'
              ? 'No pudimos completar el acceso. Probá de nuevo o entrá con tu email.'
              : undefined;

  /* La Home usa `?modo=registro` para abrir directamente el alta. Cualquier
   * otro valor (o ninguno) conserva el comportamiento histórico: login. */
  const initialMode = modo === 'registro' || modo === 'signup' ? 'signup' : 'signin';

  return <AuthOverlay banner={banner} initialMode={initialMode} />;
}
