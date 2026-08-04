# Deploying pengampunan.id

Owner-side steps, performed outside the repo. The build itself is portable static output (`npm run build` → `dist/`); any static host works. Cloudflare Pages is the recommended target — free tier, Jakarta points of presence, simple apex-domain and redirect handling.

## The repository stays private

The published site names no author (R18 in the plan). That guarantee covers the **built output only**: `LICENSE` and the git commit history carry the owner's name. Keep the repository private and deploy via one of:

- **Cloudflare Pages private-repo integration** — connect the private GitHub repo; build command `npm run build`, output directory `dist`, Node 20+.
- **Direct upload** — `npx wrangler pages deploy dist` from a local checkout; no repo connection at all.

Do not make the repository public without first scrubbing `LICENSE` and the commit history.

## Domains

1. **pengampunan.id** (primary) — register through a PANDI-accredited registrar (Niagahoster, IDwebhost, Exabytes). Registration requires Indonesian identity documents (KTP or passport).
2. **pengampunan.com** (redirect) — register anywhere (Cloudflare Registrar, Porkbun, Namecheap).
3. In Cloudflare Pages, attach `pengampunan.id` as the custom domain (apex).
4. Redirect `pengampunan.com` → `https://pengampunan.id` with a Cloudflare Redirect Rule (301, preserve path).

Until the domains resolve, the `*.pages.dev` URL works for private sharing.

## After the first deploy

- Share the URL to yourself on WhatsApp and confirm the preview card (title, description, `og.png`) renders.
- Click through every external link once on the live site.

## Seasonal maintenance

Each **Advent** and each **Lent**, review the "Ke mana pergi di Jakarta" section:

- Confirm the Cathedral's standing confession slot is still current.
- Update or replace the seasonal schedule-compilation links; keep each labeled with its season and year.
