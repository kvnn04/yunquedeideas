-- ============================================================================
-- 0021_price_pro_36399.sql — PRECIO VIGENTE PRO — ARS 36.399/mes
-- ----------------------------------------------------------------------------
-- La 0006 fijó el precio de lanzamiento en ARS 36.799/mes. Esta migración
-- actualiza el precio vigente sin tocar las suscripciones ya creadas:
-- `subscriptions.price_frozen` conserva el monto del alta (R4).
--
-- `pricing_config` es de SOLO LECTURA para el backend a propósito (0001): el
-- precio se cambia por migración / SQL Editor, nunca desde la API; la
-- service-role recibe `42501` al intentar un UPDATE.
--
-- Idempotente y auto-reparable: si la fila no existiera (base nueva o 0001
-- incompleta), la crea; si existe, actualiza monto/moneda. Aplicar a mano en
-- el SQL Editor de Supabase (TEST y producción) después de la 0006.
-- ============================================================================

insert into public.pricing_config (key, amount, currency, updated_at)
values ('pro_monthly_ars', 36399, 'ARS', now())
on conflict (key) do update
  set amount = excluded.amount,
      currency = excluded.currency,
      updated_at = now();

-- Verificación:
--   select key, amount, currency, updated_at
--     from public.pricing_config
--    where key = 'pro_monthly_ars';
--   -- esperado: 36399 · ARS
