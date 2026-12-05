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
