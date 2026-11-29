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

## Project rules

- Photos are physical JPG (PNG only for transparency) files in `public/images/`, referenced as `/images/<name>`; never WEBP, Base64, `.asset.json` pointers or remote URLs. Why: the owner wants images committed with the code.
- Business facts (phone, WhatsApp number, services, nav, Google profile link) live only in `src/lib/site.ts`. Why: one place to change contact data.
- Each page section is its own component in `src/components/site/`; `src/routes/index.tsx` only composes them. Why: the owner asked for section components.
- The decorative pipe is drawn by `Pipe` via `Shell`'s `pipe` prop (x in % of the shell, y as a CSS length from the section top). A section's first x must equal the previous section's last x. Why: the pipe must read as one continuous line.
- Site copy is Brazilian Portuguese; never add commercial claims not in `src/lib/site.ts` or memory. Why: the owner forbids invented information.
- Custom look comes from `@utility` classes and tokens in `src/styles.css`, not shadcn components. Why: the design must not look like a template.
