create table ggo_private.visit_days (
 day date not null, channel text not null, visits bigint not null,
 primary key(day,channel)
);
create table ggo_private.visit_seen (
 day date not null, token uuid not null, primary key(day,token)
);
alter table ggo_private.visit_days enable row level security;
alter table ggo_private.visit_seen enable row level security;
revoke all on ggo_private.visit_seen,ggo_private.visit_days from public,anon,authenticated;
insert into ggo_private.visit_days values ((now() at time zone 'Asia/Seoul')::date,'start',0);
create function public.ggo_count_visit(visitor_token uuid, channel_name text)
returns void language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'Asia/Seoul')::date;
begin
 if visitor_token is null or channel_name is null or channel_name not in ('direct','google','naver','daum','kakao','instagram','facebook','x','tiktok','youtube','other') or public.is_admin() then return; end if;
 insert into ggo_private.visit_seen values(today,visitor_token) on conflict do nothing;
 if not found then return; end if;
 insert into ggo_private.visit_days as d values(today,channel_name,1)
 on conflict(day,channel) do update set visits=d.visits+1;
 delete from ggo_private.visit_seen where day<today;
end $$;
revoke all on function public.ggo_count_visit(uuid,text) from public,anon,authenticated;
grant execute on function public.ggo_count_visit(uuid,text) to anon,authenticated;
create function public.ggo_admin_traffic()
returns jsonb language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'Asia/Seoul')::date;
begin
 if not public.is_admin() then raise insufficient_privilege; end if;
 return (
 with joined as (
 select (created_at at time zone 'Asia/Seoul')::date day,count(*) n from auth.users
 where created_at>=((today-29)::timestamp at time zone 'Asia/Seoul') and not coalesce(is_anonymous,false) group by 1
 ), sources as (
 select day,sum(visits) total,jsonb_object_agg(channel,visits) filter(where channel<>'start') channels
 from ggo_private.visit_days where day>=today-29 group by day
 ), calendar as (select today-i day from generate_series(0,29) i)
 select jsonb_build_object('start',(select min(day) from ggo_private.visit_days),'rows',
 jsonb_agg(jsonb_build_object('day',c.day,'visits',coalesce(s.total,0),'signups',coalesce(j.n,0),'channels',coalesce(s.channels,'{}'::jsonb)) order by c.day desc))
 from calendar c left join joined j using(day) left join sources s using(day));
end $$;
revoke all on function public.ggo_admin_traffic() from public,anon,authenticated;
grant execute on function public.ggo_admin_traffic() to authenticated;