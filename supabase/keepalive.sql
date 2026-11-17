-- Run once after restoring the project. Lets the daily keep-awake ping touch the database without reading any data.
create or replace function public.keepalive() returns timestamptz
language sql stable as $$ select now(); $$;
grant execute on function public.keepalive() to anon, authenticated;
