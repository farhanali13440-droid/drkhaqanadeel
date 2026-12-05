CREATE TABLE public.event_counts (
  event_date date NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('page_view', 'join_click')),
  utm_source text NOT NULL DEFAULT '',
  utm_medium text NOT NULL DEFAULT '',
  utm_campaign text NOT NULL DEFAULT '',
  total bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (event_date, event_type, utm_source, utm_medium, utm_campaign)
);

GRANT ALL ON public.event_counts TO service_role;

ALTER TABLE public.event_counts ENABLE ROW LEVEL SECURITY;

CREATE VIEW public.event_totals WITH (security_invoker = true) AS
  SELECT event_type, sum(total)::bigint AS total
  FROM public.event_counts
  GROUP BY event_type;

REVOKE ALL ON public.event_totals FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.event_totals TO service_role;

CREATE OR REPLACE FUNCTION public.record_event(
  _event_type text,
  _utm_source text DEFAULT '',
  _utm_medium text DEFAULT '',
  _utm_campaign text DEFAULT ''
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF _event_type NOT IN ('page_view', 'join_click') THEN
    RAISE EXCEPTION 'invalid event type';
  END IF;

  INSERT INTO public.event_counts (event_date, event_type, utm_source, utm_medium, utm_campaign, total)
  VALUES (
    (now() AT TIME ZONE 'Asia/Karachi')::date,
    _event_type,
    left(coalesce(_utm_source, ''), 100),
    left(coalesce(_utm_medium, ''), 100),
    left(coalesce(_utm_campaign, ''), 100),
    1
  )
  ON CONFLICT (event_date, event_type, utm_source, utm_medium, utm_campaign)
  DO UPDATE SET total = public.event_counts.total + 1;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.record_event(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_event(text, text, text, text) TO anon, authenticated, service_role;