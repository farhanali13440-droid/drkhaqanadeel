<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the community destination in the single exported WHATSAPP_COMMUNITY_LINK constant at the top of the home route; every community CTA uses JoinButton so destinations and new-tab behavior stay consistent.
- Keep structured clinic schedules in src/lib/clinics.ts and render their days and times from that data so schedule tests guard the displayed facts.
- Use CDN asset pointers for the supplied logo and its cropped symbol, with the symbol reused as a small local favicon; this keeps branding consistent without shipping large binaries.
- Keep community benefit images in their benefit data entries as CDN asset pointers and render them at a shared aspect ratio; this preserves image-to-topic matching and stable card dimensions.
- Keep homepage service images and alt text in their service data entries using CDN pointers with original filenames and a shared aspect ratio; this preserves topic matching and reserves image space across screen sizes.
- Render the homepage hero photo at its natural aspect ratio with object-contain and place its badges in a row beneath the frame, never over the photo, so no image content is obscured.
- Keep the homepage About portrait in its existing visual column using a filename-preserving CDN pointer and natural-height object-contain rendering to prevent cropping at any breakpoint.
- Count visitor events only through recordEvent (src/lib/tracking.functions.ts) and the record_event database function, which keep one running total per day, event type and UTM triple; count only on the published host (isCountedHost), and never add per-visitor rows, headers, IPs, cookies or third-party trackers, because the owner requires anonymous aggregate counts only.
- Keep the homepage type scale and spacing in the final "Step 4" block of src/styles.css (body text at least 15px, tap targets at least 44px); earlier .site-* blocks hold structure only, so sizing changes go in that block to avoid conflicting overrides.
- Read pathname directly from the location supplied to useLocation selectors, not from a nested location field, to prevent shared-header crashes.
- Blog sections may contain paragraphs, bullets, or both; render optional paragraphs safely so bullet-only sections do not crash articles.
