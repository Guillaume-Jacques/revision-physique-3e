-- Origine des inscriptions : canal (store_ios, store_android, ecran, web) + éventuel « via » (ami, ou ?src=…)
alter table rv_families add column if not exists source text;

create or replace function rv_source_clean(p text) returns text language sql immutable as $$
  select case when p ~ '^(store_ios|store_android|ecran|web)(\+[a-z0-9_-]{1,30})?$' then p end;
$$;

create or replace function rv_source_label(p text) returns text language sql immutable as $$
  select case when p is null then null else
    case split_part(p, '+', 1) when 'store_ios' then 'App Store iPhone' when 'store_android' then 'Google Play'
      when 'ecran' then 'appli web installée' else 'site web' end
    || case when p like '%+%' then
         case split_part(p, '+', 2) when 'ami' then ', lien d’un ami' else ', lien « ' || split_part(p, '+', 2) || ' »' end
       else '' end end;
$$;

drop function if exists rv_magic_code(text, text, text);
drop function if exists rv_magic_use(uuid, text);

create or replace function rv_magic_use(p_token uuid, p_label text, p_source text default null)
 returns json language plpgsql security definer set search_path to 'public' as $function$
declare v_m rv_magic; v_fam uuid; v_par uuid; v_tok uuid; v_f rv_families;
begin
  select * into v_m from rv_magic where token = p_token for update;
  if v_m.token is null then return json_build_object('error','bad_link'); end if;
  if v_m.used_at is not null and v_m.used_at < now() - interval '2 minutes' then return json_build_object('error','used_link'); end if;
  if v_m.expires_at < now() then return json_build_object('error','old_link'); end if;
  select id, family_id into v_par, v_fam from rv_profiles where role = 'parent' and email = v_m.email limit 1;
  if v_par is null then
    select id into v_fam from rv_families where email = v_m.email;
    if v_fam is null then
      if not v_m.consent then return json_build_object('error','consent'); end if;
      insert into rv_families(email, consent_at, source) values (v_m.email, now(), rv_source_clean(p_source)) returning id into v_fam;
      if v_m.invite is not null then
        update rv_invites set used_at = now(), used_by = v_fam where code = v_m.invite and used_at is null;
      end if;
    end if;
    select * into v_f from rv_families where id = v_fam;
    select id into v_par from rv_profiles where family_id = v_fam and role = 'parent' and (email is null or email = v_m.email) order by created_at limit 1;
    if v_par is null then
      insert into rv_profiles(label, role, family_id, email, notify, weekly) values ('Parent', 'parent', v_fam, v_m.email, v_f.notify, v_f.weekly) returning id into v_par;
    else
      update rv_profiles set email = v_m.email, notify = coalesce(notify, v_f.notify), weekly = coalesce(weekly, v_f.weekly) where id = v_par;
    end if;
  end if;
  update rv_profiles set joined_at = coalesce(joined_at, now()) where id = v_par;
  update rv_magic set used_at = coalesce(used_at, now()) where token = p_token;
  v_tok := rv_new_session(v_par, p_label);
  return json_build_object('token', v_tok, 'role', 'parent', 'name', 'Parent');
end $function$;

create or replace function rv_magic_code(p_email text, p_code text, p_label text, p_source text default null)
 returns json language plpgsql security definer set search_path to 'public' as $function$
declare v_m rv_magic;
begin
  select * into v_m from rv_magic
   where email = lower(trim(p_email)) and used_at is null and expires_at > now() and code is not null
   order by created_at desc limit 1 for update;
  if v_m.token is null then return json_build_object('error','no_code'); end if;
  if v_m.tries >= 5 then return json_build_object('error','locked'); end if;
  if v_m.code <> regexp_replace(coalesce(p_code, ''), '\D', '', 'g') then
    update rv_magic set tries = tries + 1 where token = v_m.token;
    return json_build_object('error', case when v_m.tries + 1 >= 5 then 'locked' else 'bad_code' end);
  end if;
  return rv_magic_use(v_m.token, p_label, p_source);
end $function$;

grant execute on function rv_magic_use(uuid, text, text) to anon, authenticated, service_role;
grant execute on function rv_magic_code(text, text, text, text) to anon, authenticated, service_role;

create or replace function rv_notify_signup() returns trigger language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare v_sec text;
begin
  if new.is_admin or new.email = (select v from rv_config where k = 'review_email') then return new; end if;
  select v into v_sec from rv_config where k = 'cron_secret';
  perform net.http_post(url := 'https://mqxotaaqhonxbficrkgc.supabase.co/functions/v1/rv-push',
    body := jsonb_build_object('action', 'signup', 'email', new.email, 'source', rv_source_label(new.source)),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron', v_sec));
  return new;
exception when others then return new;
end $function$;

-- Tableau de bord admin : répartition par origine + origine de chaque famille
create or replace function rv_admin_stats(p_token uuid)
 returns json language plpgsql security definer set search_path to 'public' as $function$
declare v_prof rv_profiles;
begin
  v_prof := rv_profile_from_token(p_token);
  if v_prof.id is null or v_prof.role <> 'parent' or not coalesce((select is_admin from rv_families where id = v_prof.family_id), false) then
    return json_build_object('error','auth');
  end if;
  return json_build_object(
    'families', (select count(*) from rv_families),
    'families_7', (select count(*) from rv_families f where f.consent_at > now() - interval '7 days'),
    'parents_seen_7', (select count(distinct p.family_id) from rv_sessions s join rv_profiles p on p.id = s.profile_id where p.role = 'parent' and s.last_seen > now() - interval '7 days'),
    'children', (select count(*) from rv_profiles where role = 'student'),
    'children_linked', (select count(distinct s.profile_id) from rv_sessions s join rv_profiles p on p.id = s.profile_id where p.role = 'student'),
    'active_today', (select count(distinct a.profile_id) from rv_attempts a join rv_profiles p on p.id = a.profile_id where p.role = 'student' and a.ts > date_trunc('day', now() at time zone 'Europe/Paris') at time zone 'Europe/Paris'),
    'active_7', (select count(distinct a.profile_id) from rv_attempts a join rv_profiles p on p.id = a.profile_id where p.role = 'student' and a.ts > now() - interval '7 days'),
    'ex_7', (select count(*) from rv_attempts a join rv_profiles p on p.id = a.profile_id where p.role = 'student' and a.ts > now() - interval '7 days'),
    'ex_all', (select count(*) from rv_attempts a join rv_profiles p on p.id = a.profile_id where p.role = 'student'),
    'sources', (select coalesce(json_agg(json_build_object('canal', s.canal, 'n', s.n, 'n7', s.n7) order by s.n desc), '[]'::json) from (
       select coalesce(split_part(f.source, '+', 1), 'inconnu') canal, count(*) n, count(*) filter (where f.consent_at > now() - interval '7 days') n7
       from rv_families f where not f.is_admin and f.email is distinct from (select v from rv_config where k = 'review_email') group by 1) s),
    'vias', (select coalesce(json_agg(json_build_object('via', s.via, 'n', s.n) order by s.n desc), '[]'::json) from (
       select split_part(f.source, '+', 2) via, count(*) n from rv_families f where f.source like '%+%' group by 1) s),
    'list', coalesce((select json_agg(x order by x.created desc) from (
       select f.email, coalesce(f.consent_at, (select min(created_at) from rv_profiles where family_id = f.id)) created, rv_source_label(f.source) source,
         (select count(*) from rv_profiles c where c.family_id = f.id and c.role = 'student') kids,
         (select max(a.ts) from rv_attempts a join rv_profiles c on c.id = a.profile_id where c.family_id = f.id and c.role = 'student') last_ex,
         (select count(*) from rv_attempts a join rv_profiles c on c.id = a.profile_id where c.family_id = f.id and c.role = 'student' and a.ts > now() - interval '7 days') ex7
       from rv_families f limit 50) x), '[]'::json)
  );
end $function$;
