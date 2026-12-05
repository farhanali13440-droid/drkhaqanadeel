// Anonymous aggregate counting: only the event type and these three UTM values ever leave the page.
export const EVENT_TYPES = ["page_view", "join_click"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export type UtmValues = { utm_source: string; utm_medium: string; utm_campaign: string };

export const UTM_MAX_LENGTH = 100;

export function readUtm(search: string): UtmValues {
  const params = new URLSearchParams(search);
  const pick = (key: string) => (params.get(key) ?? "").trim().slice(0, UTM_MAX_LENGTH);
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
  };
}

const PREVIEW_SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const LIVE_PREVIEW_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com"];

// Editor previews and local runs are the owner's own views, so only the published site is counted.
export function isCountedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return false;
  if (LIVE_PREVIEW_SUFFIXES.some((suffix) => host.endsWith(suffix))) return false;
  if (!PREVIEW_SUFFIXES.some((suffix) => host.endsWith(suffix))) return true;
  const first = host.split(".")[0] ?? "";
  if (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first)) return false;
  if (/^live--[0-9a-f-]{36}(?:-thr_[a-z0-9]+)?$/.test(first)) return false;
  if (/^project--.+-dev$/.test(first)) return false;
  return true;
}
