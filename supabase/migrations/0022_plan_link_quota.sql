-- ============================================================================
-- 0022_plan_link_quota.sql — CUPO MENSUAL DE LINKS GENÉRICO POR PLAN
-- ----------------------------------------------------------------------------
-- Decisión del titular (dic-2026):
--   · FREE: 2 enlaces activos a la vez + 10 por mes calendario.
--   · PRO y `pro_grace`: 10 enlaces activos a la vez + 80 por mes calendario
--     (America/Argentina/Buenos_Aires, clave `YYYY-MM`).
--   · El contador es PERSISTENTE por cuenta/plan/mes: borrar un link NO
--     devuelve cupo mensual. Si el INSERT posterior falla, la API reintegra.
--
-- Diseño GENÉRICO para no necesitar SQL nuevo al sumar planes:
--   · tabla `user_monthly_link_usage (user_id, plan_tier, month_key, count)`;
--   · RPCs `consume_plan_link_quota(...)` / `refund_plan_link_quota(...)`.
--   El tier `pro` cubre PRO y `pro_grace`. FREE conserva INTACTO el contador
--   legacy de la migración 0019 (`users.free_links_month_*`); este esquema se
--   usa para los planes pagados y para los que se agreguen en el futuro.
--
-- La reserva es ATÓMICA: el INSERT ... ON CONFLICT DO UPDATE condicional
-- serializa dos publishes simultáneos y jamás supera `p_limit`.
-- Grants SOLO para service_role; anon/authenticated no pueden tocar el cupo.
--
-- Idempotente: create table if not exists + create or replace function.
-- Se aplica A MANO en el SQL Editor de Supabase, como 0010–0021.
-- ============================================================================

create table if not exists public.user_monthly_link_usage (
  user_id    uuid not null references public.users (id) on delete cascade,
  plan_tier  text not null,
  month_key  text not null,
  count      integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, plan_tier, month_key),
  constraint user_monthly_link_usage_plan_tier_format
    check (plan_tier ~ '^[a-z][a-z0-9_]{0,31}$'),
  constraint user_monthly_link_usage_month_key_format
    check (month_key ~ '^[0-9]{4}-(0[1-9]|1[0-2])$'),
  constraint user_monthly_link_usage_count_nonnegative
    check (count >= 0)
);

comment on table public.user_monthly_link_usage is
  'Contador mensual de links generados por plan. Una fila por cuenta, tier y mes calendario AR (YYYY-MM). Borrar un link NO devuelve cupo mensual.';

comment on column public.user_monthly_link_usage.plan_tier is
  'Tier de cupo: `pro` cubre PRO/pro_grace. Al sumar un plan nuevo alcanza con sus topes en lib/links/retention.ts.';

comment on column public.user_monthly_link_usage.month_key is
  'Mes calendario en America/Argentina/Buenos_Aires (YYYY-MM).';

comment on column public.user_monthly_link_usage.count is
  'Links generados durante month_key. Se reinicia al cambiar de mes (fila nueva); borrar links NO devuelve cupo.';

-- RLS defensiva: solo service_role (BYPASSRLS) o la política explícita.
alter table public.user_monthly_link_usage enable row level security;

drop policy if exists user_monthly_link_usage_service_role
  on public.user_monthly_link_usage;
create policy user_monthly_link_usage_service_role
  on public.user_monthly_link_usage
  for all
  to service_role
  using (true)
  with check (true);

-- ============================================================================
-- RESERVA ATÓMICA DE UN LINK DEL PLAN
-- ----------------------------------------------------------------------------
-- Devuelve SIEMPRE una fila:
--   allowed=true  ⇒ el cupo quedó reservado (used ya incluye este link);
--   allowed=false ⇒ límite alcanzado o mes/tier inválido (used real del mes).
-- El INSERT ... ON CONFLICT DO UPDATE ... WHERE toma el lock de la fila:
-- dos requests concurrentes se serializan y el segundo reevalúa el tope.
-- ============================================================================
create or replace function public.consume_plan_link_quota(
  p_user_id uuid,
  p_plan_tier text,
  p_month_key text,
  p_limit integer
)
returns table (allowed boolean, month_key text, used integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_used integer;
begin
  -- Entrada inválida: fail-closed (no reserva nada).
  if p_user_id is null
     or p_plan_tier is null
     or p_plan_tier !~ '^[a-z][a-z0-9_]{0,31}$'
     or p_month_key is null
     or p_month_key !~ '^[0-9]{4}-(0[1-9]|1[0-2])$'
     or p_limit is null
     or p_limit < 1 then
    return query select false, p_month_key, 0;
    return;
  end if;

  insert into public.user_monthly_link_usage as u
    (user_id, plan_tier, month_key, count, updated_at)
  values
    (p_user_id, p_plan_tier, p_month_key, 1, now())
  on conflict (user_id, plan_tier, month_key) do update
    set count = u.count + 1,
        updated_at = now()
    where u.count < p_limit
  returning u.count into v_used;

  if found then
    return query select true, p_month_key, v_used;
    return;
  end if;

  -- Sin UPDATE: ya llegó al límite del mes. Se devuelve el uso real.
  select coalesce(u.count, 0)
    into v_used
    from public.user_monthly_link_usage u
   where u.user_id = p_user_id
     and u.plan_tier = p_plan_tier
     and u.month_key = p_month_key;

  return query select false, p_month_key, coalesce(v_used, 0);
end;
$$;

-- Si el INSERT del link falla después de reservar, se devuelve el cupo.
create or replace function public.refund_plan_link_quota(
  p_user_id uuid,
  p_plan_tier text,
  p_month_key text
)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  update public.user_monthly_link_usage u
     set count = greatest(u.count - 1, 0),
         updated_at = now()
   where u.user_id = p_user_id
     and u.plan_tier = p_plan_tier
     and u.month_key = p_month_key;
$$;

-- ============================================================================
-- GRANTS — solo service-role (el contador no se toca desde el cliente).
-- ============================================================================
grant usage on schema public to service_role;

revoke all on table public.user_monthly_link_usage
  from public, anon, authenticated;
grant select, insert, update, delete on table public.user_monthly_link_usage
  to service_role;

revoke all on function public.consume_plan_link_quota(uuid, text, text, integer)
  from public, anon, authenticated;
revoke all on function public.refund_plan_link_quota(uuid, text, text)
  from public, anon, authenticated;

grant execute on function public.consume_plan_link_quota(uuid, text, text, integer)
  to service_role;
grant execute on function public.refund_plan_link_quota(uuid, text, text)
  to service_role;

-- PostgREST cachea el esquema: recargarlo para que tabla/RPCs queden disponibles.
notify pgrst, 'reload schema';

-- Verificación (copiable en el SQL Editor):
--   select * from public.user_monthly_link_usage order by updated_at desc;
--   select * from public.consume_plan_link_quota('<uuid>', 'pro', '2026-12', 80);
--   select * from public.refund_plan_link_quota('<uuid>', 'pro', '2026-12');
-- ============================================================================
