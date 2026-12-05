import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { EVENT_TYPES, UTM_MAX_LENGTH } from "./tracking";

const utm = z.string().max(UTM_MAX_LENGTH);
const eventSchema = z.object({
  event_type: z.enum(EVENT_TYPES),
  utm_source: utm,
  utm_medium: utm,
  utm_campaign: utm,
});

// Adds 1 to the day's total. Reads no headers, IP address or cookies, and stores nothing about the visitor.
export const recordEvent = createServerFn({ method: "POST" })
  .inputValidator((d) => eventSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { error } = await supabasePublic.rpc("record_event", {
      _event_type: data.event_type,
      _utm_source: data.utm_source,
      _utm_medium: data.utm_medium,
      _utm_campaign: data.utm_campaign,
    });
    if (error) {
      console.error("record_event failed", error.message);
      return { ok: false };
    }
    return { ok: true };
  });
