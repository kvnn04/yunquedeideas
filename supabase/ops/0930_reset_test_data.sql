-- ============================================================================
-- 0930_reset_test_data.sql — BORRADO TOTAL DE DATOS DE PRUEBA
-- ----------------------------------------------------------------------------
-- ⚠️  DESTRUCTIVO E IRREVERSIBLE. No ejecutar en una base con usuarios reales.
--
-- Para qué sirve:
--   Dejar una base de TEST/QA sin cuentas, proyectos, links, pagos, aceptaciones
--   ni solicitudes legales, conservando el esquema y `pricing_config`.
--
-- Cómo usarlo:
--   1. Hacer un backup de la base (Supabase → Database → Backups) o exportar
--      las tablas que se quieran conservar.
--   2. Cambiar la línea `v_confirm constant text := 'NO';` por
--      `v_confirm constant text := 'BORRAR_TODO';`.
--   3. Pegar el bloque completo en el SQL Editor y ejecutarlo.
--   4. Vaciar los buckets de Storage desde el Dashboard:
--      `branding`, `link-assets` y `designs` → Empty bucket.
--   5. Si la base es la de producción, correr después
--      `0021_price_pro_36399.sql` para dejar el precio vigente.
--
-- No toca:
--   · el esquema ni las funciones/RLS;
--   · `public.pricing_config` (el precio se actualiza con la migración 0021);
--   · los objetos de Storage (se vacían desde el Dashboard).
-- ============================================================================

begin;

do $$
declare
  v_confirm constant text := 'NO';  -- cambiar a 'BORRAR_TODO' para habilitar
begin
  if v_confirm <> 'BORRAR_TODO' then
    raise exception
      'Reset bloqueado: cambiá v_confirm a BORRAR_TODO después de hacer el backup.';
  end if;
end $$;

-- 1) Datos de la app. El TRUNCATE explícito evita depender del orden de FKs.
truncate table
  public.link_responses,
  public.link_approvals,
  public.links,
  public.payment_adjustments,
  public.refund_requests,
  public.legal_requests,
  public.legal_acceptances,
  public.checkout_intents,
  public.payments,
  public.subscriptions,
  public.mp_preapproval_plans,
  public.projects,
  public.users
restart identity cascade;

-- 2) Cuentas de Supabase Auth. El cascade limpia identidades, sesiones y
--    cualquier fila restante que dependa de auth.users.
delete from auth.users;

-- 3) Verificación rápida: todas las filas de datos deben dar 0.
--    (pricing_config debe seguir con su única fila.)
-- select 'users' as tabla, count(*) from public.users
-- union all select 'projects', count(*) from public.projects
-- union all select 'links', count(*) from public.links
-- union all select 'payments', count(*) from public.payments
-- union all select 'subscriptions', count(*) from public.subscriptions
-- union all select 'legal_acceptances', count(*) from public.legal_acceptances
-- union all select 'pricing_config', count(*) from public.pricing_config;

commit;
