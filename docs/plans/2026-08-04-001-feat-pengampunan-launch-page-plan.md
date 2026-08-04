---
title: Pengampunan Launch Page - Plan
type: feat
date: 2026-08-04
topic: pengampunan-launch-page
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
---

# Pengampunan Launch Page - Plan

## Goal Capsule

- **Objective:** Launch pengampunan.id as a single Bahasa Indonesia invitational page — structured Sadar → Siap → Pergi → Kembali — that carries a lapsed Indonesian Catholic from not knowing what the state of grace is to going to confession in Jakarta.
- **Product authority:** Victor (site owner). The broader resource-center vision — Jakarta confession directory, bishop petition, full digitized booklet — is context only, not active scope; see How This Work Fits Together.
- **Authority hierarchy:** this plan > repo conventions (the repo is fresh; this plan sets them). Product behavior is owned by the R-IDs; implementation mechanism by the KTDs.
- **Execution profile:** single branch, smoke-first verification (KTD5); no unit-test framework.
- **Stop conditions:** stop and surface rather than guess when content would require asserting doctrine beyond what a sourced quote supports (R15), when a quote's original text cannot be located to translate from (R17), or when scope would grow into the deferred areas (directory, petition, booklet).
- **Tail ownership:** the calling pipeline owns simplify, review, commit, and PR after implementation.

- **Product Contract preservation:** Product Contract unchanged, except Outstanding Questions — its three Deferred-to-Planning items are now resolved by the Planning Contract (platform/hosting → KTD1, KTD4; source list per claim → per-unit source candidates in U4/U5; schedule freshness → U5 approach and Definition of Done) and the section is removed as resolved.

---

## Product Contract

### Summary

One excellent Bahasa Indonesia page at pengampunan.id that walks a returning Catholic through the whole journey — realizing what the state of grace is, preparing, going to confession, and returning regularly — with every teaching quoted from official Church sources and every fear about the confessional answered. The page is built to unfold later into a journey-shaped site with deeper layers behind each stage.

### Problem Frame

Most Indonesian Catholics are never taught to go to confession. At a marriage preparation course in a Jakarta parish, 4 of 72 participants had been to confession within the past year — people preparing to receive a sacrament, living for years outside the state of grace, without the vocabulary to know it. The concept itself is missing: "keadaan rahmat" appears online only inside doctrinal and apologetic prose, never as a plain-language page addressed to a reader.

Three obstacles keep people away. Parishes rarely publish regular confession schedules, so going requires asking a priest — which feels like an imposition. Nobody knows what happens inside the confessional, so fear fills the gap. And the spiritual resources that could answer both are largely in English, which does not land for most Indonesians on spiritual matters.

The existing Bahasa Indonesia material does not close the gap. katolisitas.org defends confession against objections; KAJ publishes the full rite text buried in a document archive; parish sites post administrative schedules; news portals own shallow "cara mengaku dosa" listicles. Everything teaches *about* the sacrament or documents it; nothing walks a person *into* it. The closest thing to a returner's invitation found online is one abandoned personal blog post from 2015.

### Key Decisions

- **Domain: pengampunan.id primary, pengampunan.com redirecting.** (session-settled: user-directed — chosen over pengampunan.com alone, sakramentobat.id, and pengakuandosa.com: the name leads with what God offers rather than the procedure, and .id reads local to the Indonesian audience; both names were unregistered at decision time.) Governs R19.
- **One page that unfolds into a journey-shaped site.** (session-settled: user-directed — chosen over building the multi-page journey first and over a classic resource-center library: fastest path to one real person, and it structurally avoids a site that teaches about confession without walking anyone into it.) Governs R1, R5.
- **Anonymous site; authority through radical sourcing.** (session-settled: user-directed — chosen over launching under the owner's name after the trust question was surfaced: trust is established by showing that everything taught is quoted from official Church documents, properly cited.) Governs R15, R16, R18.
- **No permissions sought for quotations.** (session-settled: user-directed — chosen over seeking permissions before launch: official Church teaching and Scripture are freely quotable as short, attributed excerpts; translating from the original documents keeps this airtight against the copyrighted Indonesian editions.) Governs R15, R17.
- **Urgency only in the opening question; invitation everywhere after.** (session-settled: user-approved — the register tension was surfaced and accepted: the five convictions the page must produce are all invitations, so only the thesis question is sharp.) Governs R2, R3.
- **Own the empty ground, not the crowded ground.** (session-settled: user-approved — no competing with news portals for generic "cara mengaku dosa" search traffic; the returner's on-ramp, the state-of-grace explainer, and the combined single-page journey are confirmed unoccupied.) Governs R6, R10, R12.
- **Bahasa Indonesia throughout.** Indonesians largely do not absorb spiritual content in English; the site exists because the material that could help is in the wrong language.

### Actors

- A1. **The returner** — the archetype is a husband and father from the marriage-prep course: baptized, sacramentally active enough to marry in the Church, has not confessed in years, was never taught what the state of grace is, and believes asking a priest for confession is a bother. All register and depth decisions are written for him.
- A2. **The parish** — priests and parish offices; external to the site but the destination of its call to action, reached through published schedules or the reader's own request.

### Requirements

**Journey and register**

- R1. The site launches as one Bahasa Indonesia page at pengampunan.id, structured as four journey stages: Sadar (realize), Siap (prepare), Pergi (go), Kembali (return).
- R2. The page opens with the thesis question: "Mengapa hidup dalam dosa berat? Alami kerahiman Allah sekarang melalui Sakramen Tobat."
- R3. Urgency appears only in the opening question; every section after it is warm, invitational, and addressed directly to the reader.
- R4. Each stage ends by leading the reader into the next; the page never dead-ends.
- R5. The page's structure must unfold later into per-stage pages with "go deeper" layers, without discarding launch content.

**Sadar — realize**

- R6. A plain-language explanation of the state of grace: what it is, how mortal sin destroys it, and why to restore it now.
- R7. The content produces five convictions in the reader:
  - The Catholic Church encourages frequent confession.
  - Confession is the faithful's right; asking for it is not bothering the priest.
  - Whoever is out of the state of grace should restore it with God as soon as possible.
  - Living outside the state of grace wounds marriage, children, and work.
  - "I should just go."

**Siap — prepare**

- R8. An examination of conscience written for an adult returning after years away.
- R9. The full text of Doa Tobat (the Act of Contrition).

**Pergi — go**

- R10. A complete walkthrough of confession: the penitent's words step by step, what the priest says, and the absolution formula in full.
- R11. The walkthrough dissolves fear: it teaches that the priest acts as Christ's minister and that absolution given by the Church's own formula is the assurance that sins are forgiven.
- R12. A where-to-go section for Jakarta: the Cathedral's standing weekly slot, links to seasonal schedule compilations, and a copy-ready message for requesting confession from any parish.

**Kembali — return**

- R13. The case for regular, frequent confession, drawn from Church encouragement and the saints.
- R14. The saints' words on confession appear throughout the page, concentrated in Kembali.

**Sourcing and trust**

- R15. Every doctrinal claim is backed by a quoted official source — Scripture, the Catechism, papal documents, the saints — translated into Bahasa Indonesia with a proper citation.
- R16. Each quote links to the original document online when one exists.
- R17. Quotes are short excerpts, and translations are made from the original documents rather than copied from copyrighted Indonesian editions.
- R18. The site names no author.

**Domain**

- R19. The site lives at pengampunan.id; pengampunan.com redirects to it.

### Key Flows

- F1. The returner's journey
  - **Trigger:** A link to the page arrives in a WhatsApp group or a search for the state of grace lands here.
  - **Actors:** A1
  - **Steps:** The opening question stops him → Sadar names what he has been living without → Siap gives him the examination and the Doa Tobat → Pergi shows him word-for-word what will happen and where to go → he goes within days → he returns to Kembali and makes confession regular.
  - **Outcome:** One person back in the state of grace, with a page he can share the same way it reached him.
  - **Covers:** R1–R14.
- F2. Asking a parish
  - **Trigger:** The reader is ready to go but no published schedule fits.
  - **Actors:** A1, A2
  - **Steps:** He copies the provided message → sends it to his parish office → receives a time.
  - **Outcome:** Asking for confession stops feeling like bothering the priest; it becomes a normal request the Church welcomes.
  - **Covers:** R12.

### Acceptance Examples

- AE1. **Covers R10, R11.** Given a reader who has not confessed in fifteen years and is afraid of the confessional, when he finishes Pergi, then he knows word-for-word what he will say and hear — including the absolution formula — and why that formula assures him his sins are forgiven.
- AE2. **Covers R15–R17.** Given any doctrinal sentence on the page, when a reader checks it, then a short Bahasa Indonesia quote with a proper citation backs it, linking to the original document where one exists online.
- AE3. **Covers R12.** Given a reader ready to go with no scheduled confession nearby, when he reaches the where-to-go section, then he can send the provided message to his parish without composing anything himself.

### Success Criteria

- The site has done its work when one person returns to confession because of it — success is qualitative and personal, not a traffic metric.
- A cold reader can state the five convictions of R7 in his own words after one read.
- From any point on the page, the next step is visible (per R4).

### Scope Boundaries

**Deferred for later**

- Year-round Jakarta confession-schedule directory — the launch page links only what already exists.
- Online petition to the bishop for scheduled parish confessions.
- The full text of the physical confession booklet — becomes a "go deeper" layer once scanned; its republication rights are unresolved.
- Unfolding into per-stage pages and deeper articles.
- Coverage beyond Jakarta.

**Outside this product's identity**

- Generic "cara mengaku dosa" SEO listicle content — news portals own it, and it serves searchers, not returners.
- Apologetics and debate — katolisitas.org already defends the sacrament; this site invites.
- Any in-app or digital "confession" feature — confession happens in person with a priest, only.

<!-- ce-section: work-relationships -->
### How This Work Fits Together

This plan owns the launch page only. The breakdown below is the current understanding of the surrounding work, not a committed roadmap; later plans may revise, split, merge, or discard these areas.

```mermaid
flowchart TB
  L[Launch page: pengampunan.id] --> S1[Sadar page]
  L --> S2[Siap page]
  L --> S3[Pergi page]
  L --> S4[Kembali page]
  S1 -.-> B[Booklet deep layer]
  S3 -.-> D[Jakarta directory]
  S4 -.-> P[Bishop petition]
```

- Stage-page unfolding — **enabled by** R5; each launch section becomes its own page with deeper layers.
- Booklet digitization — **depends on** the owner scanning the physical booklet and resolving republication rights; lands as the deep layer behind Sadar/Siap.
- Jakarta year-round directory — **can proceed independently**; would make Pergi evergreen. **Still to decide:** how schedule data stays current.
- Bishop petition — **depends on** the site having substance and readership first. **Still to decide:** how a deliberately anonymous site carries a petition credibly.

### Dependencies / Assumptions

- Domain registration is an owner-side action: pengampunan.id and pengampunan.com were both unregistered as of 2026-08-04 (RDAP check); .id registration requires Indonesian identity documents.
- The physical booklet is unscanned and its cover image has not yet been shared; nothing in launch scope depends on it.
- Assumption: short, attributed quotations of official Church documents and Scripture require no permission; translating from original documents avoids the copyrights of the Indonesian Catechism and LAI Bible editions.
- Assumption: original-document links will often point to Latin or English texts on vatican.va, since official Indonesian versions are rarely online — acceptable under R16's "when one exists."
- Assumption: launch carries no analytics commitment; success is judged qualitatively.

### Sources / Research

- Keuskupan Surabaya catechist eBook on Sakramen Tobat (keuskupansurabaya.org/media/document/DOSA_SAKRAMEN_TOBAT_-_eBook.pdf) — read in full; doctrinally rich reference for sin, the sacrament, and indulgences; catechist register with no walkthrough, examen, or invitational content.
- KAJ rite text (kaj.or.id/dokumen/sakramen-sakramen/sakramen-pengakuan-dosa) — the fullest existing walkthrough: penitent's words, absolution text, examination of conscience; formal-liturgical register. Verified live 2026-08-04.
- Jakarta Cathedral confession page (katedraljakarta.or.id/sakramen-rekonsiliasi) — standing slot Fridays 16:00–17:30 plus by-appointment contacts. Verified live 2026-08-04.
- Seasonal schedule compilations: KAJ Advent/Lent news posts; katolikkeren.com/pengakuandosakaj2025/ (community aggregator, Advent-only, partial) — timed out at planning time; include only if it resolves at implementation.
- Doa Tobat text reference: imankatolik.or.id/doatobat.html. Verified live 2026-08-04.
- Catechism of the Catholic Church online (vatican.va/archive/ENG0015/_INDEX.HTM) — link target for KGK citations. Verified live 2026-08-04.
- katolisitas.org "Masih Perlukah Sakramen Pengakuan Dosa?" series — apologetics register; its comment sections show readers asking for practical help.
- Domain availability: RDAP checks on 2026-08-04 — pengampunan/pengakuandosa/sakramentobat in .com and .id all unregistered, kerahiman.id unregistered, tobat.id taken.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **Build with Astro as a fully static site.** Chosen over hand-written HTML (copy-paste pain the moment R5 unfolds the page into stages) and over heavier frameworks (no backend, no client interactivity needed). Astro emits zero client JavaScript by default, its components map one-to-one onto the four stages, and its content collections give the quote system a typed home (targeting Astro 5's Content Layer API, which places the schema at `src/content.config.ts`). Node is available on the build machine. Serves R1, R5.
- KTD2. **Quotes are structured content entries, never inline prose.** (session-settled: user-directed — inherited from the Product Contract's radical-sourcing decision, which Governs R15, R16, R18; chosen over quoting inline in page prose: a schema makes proper sourcing enforceable at build time rather than by discipline.) Each entry carries the BI text, source name, precise reference (e.g., KGK 1458), the original-document URL when one exists, and a note of which original the translation was made from. A single Quote component renders every doctrinal citation. Serves R15–R17.
- KTD3. **Vanilla modern CSS with design tokens; no CSS framework.** The page is typography-first long-form reading; a token layer (type scale, measure, rhythm, color) in one stylesheet serves it better than a utility framework dependency. Serves R3's register through craft, and keeps the toolchain minimal.
- KTD4. **Static output portable to any host; Cloudflare Pages recommended.** The build produces plain static files. Cloudflare Pages is the recommended target (free tier, Jakarta points of presence for fast Indonesian mobile loads, simple apex-domain and redirect handling for R19). Hosting, DNS, and domain registration are owner-side steps documented in U6 — the repo never gates on them.
- KTD5. **Smoke and content-integrity verification instead of a unit-test framework.** The site has no application logic to unit-test. Verification is: the build succeeds, the quote schema validates every entry, all external links resolve, and the rendered page contains the required texts and structure. Each unit's test scenarios name rendered-output checks, and U6 sweeps the whole page.

### Assumptions

- The Astro/Node toolchain is acceptable — the repo is empty, so this plan sets the convention (headless run; recorded as an assumption rather than asked).
- Launch content is authored in Bahasa Indonesia by the implementer directly from the official sources; Victor reviews register and doctrine after implementation. The plan pins source candidates per unit; exact excerpt selection happens at implementation with each link verified then.
- Attributed quotes named as candidates (e.g., Padre Pio's "confession is the soul's bath") are verified against a citable source at implementation; a quote that cannot be sourced precisely is dropped, per the Goal Capsule stop conditions.
- A copy-to-clipboard affordance for the parish message (AE3) may add one small inline script as the page's only JavaScript; selectable plain text is the acceptable no-JS fallback. The script uses Astro's `is:inline` directive so it ships inline rather than as a bundled file, keeping the "zero unexpected JS" gate honest.
- Carve-out to R17 for spoken rite texts: the penitent's words, the priest's responses, and the absolution formula are quoted verbatim from the KAJ-published Indonesian rite with attribution — limited to the spoken formulas — because AE1 requires matching what is actually said in the confessional; a fresh translation from the Latin original would not.

### High-Level Technical Design

```mermaid
flowchart TB
  QD[Quote entries in src/content/quotes] --> QC[Quote component]
  GC[Global CSS tokens] --> BL[Base layout]
  QC --> SD[Sadar section]
  QC --> SP[Siap section]
  QC --> PG[Pergi section]
  QC --> KB[Kembali section]
  BL --> IX[index page]
  SD --> IX
  SP --> IX
  PG --> IX
  KB --> IX
```

Each stage is its own component so that R5's unfolding is a promotion — a stage component becomes a page — rather than a rewrite. The quote collection is the single channel through which doctrine enters the page (KTD2).

### Output Structure

Scope declaration, not a constraint — the implementer may adjust if a better layout emerges:

```text
astro.config.mjs
package.json
public/                     # favicon, self-hosted font files if used
src/
  content.config.ts         # quote schema (KTD2)
  content/quotes/           # one entry per quote, BI text + citation + original URL
  components/Quote.astro
  components/stages/
    Sadar.astro
    Siap.astro
    Pergi.astro
    Kembali.astro
  layouts/Base.astro
  styles/global.css
  pages/index.astro
```

---

## Implementation Units

### U1. Scaffold the Astro site and design system

- **Goal:** A buildable Astro project with a Bahasa Indonesia base layout, typography-first design tokens, and share-ready metadata.
- **Requirements:** R1 (page exists, BI), R18; KTD1, KTD3.
- **Dependencies:** none.
- **Files:** `package.json`, `astro.config.mjs`, `src/layouts/Base.astro`, `src/styles/global.css`, `src/pages/index.astro` (skeleton), `public/og.png`, `public/`.
- **Approach:**
  1. Initialize Astro with static output; `lang="id"` on the root element.
  2. Design tokens in `global.css`: type scale for long-form reading, comfortable measure, generous line height, restrained palette suited to the site's register (per R3) — with floors: minimum 4.5:1 text contrast, a visible focus style on every interactive element, touch targets sized for mobile taps, and a `prefers-color-scheme` dark variant derived from the same token layer.
  3. Head metadata: BI title carrying the thesis, meta description, and Open Graph tags so a WhatsApp share (F1's trigger) previews well — including `public/og.png` (1200×630), a simple typographic card carrying the thesis question, with no author identification per R18.
  4. No author identification anywhere (R18); no analytics.
- **Execution note:** This is scaffolding/config; prefer build-and-render smoke verification over unit coverage.
- **Test scenarios:**
  - Build produces static output containing `index.html`.
  - Rendered head has `lang="id"`, a BI title and description, and Open Graph title/description/image tags; `public/og.png` exists in the build.
  - Built output ships no client JavaScript bundles.
  - Interactive elements show a visible focus style; text tokens meet the 4.5:1 contrast floor in both light and dark schemes.
  - No author name appears anywhere in the output (R18).
- **Verification:** `npm run build` succeeds; rendered HTML inspected against the scenarios above.

### U2. Quote content system

- **Goal:** Structured quote entries with build-enforced sourcing, rendered by one Quote component.
- **Requirements:** R15, R16, R17; KTD2. Covers AE2.
- **Dependencies:** U1.
- **Files:** `src/content.config.ts`, `src/content/quotes/` (seed entries), `src/components/Quote.astro`.
- **Approach:** Schema requires BI text, source name, and precise reference; original-document URL and translation-source note are optional fields per R16's "when one exists" and R17. The component renders blockquote, citation line, and the external link when present. Seed with two or three entries to prove the pipeline before U4/U5 add the full set.
- **Test scenarios:**
  - An entry missing its source reference fails the build with a schema error.
  - An entry with an original URL renders an anchor to it; an entry without renders the citation with no dead link.
  - Every seeded original URL resolves (link check).
- **Verification:** Build-time validation passes on the seed set; deliberately broken entry fails.

### U3. Page structure: thesis opening and four stages

- **Goal:** The index page composed as the journey: opening question, four stage sections, each leading into the next.
- **Requirements:** R1, R2, R4, R5; F1 (structural level).
- **Dependencies:** U1.
- **Files:** `src/pages/index.astro`, `src/components/stages/Sadar.astro`, `src/components/stages/Siap.astro`, `src/components/stages/Pergi.astro`, `src/components/stages/Kembali.astro` (placeholder content).
- **Approach:** Each stage is its own component (KTD1 rationale; R5). The opening renders R2's question verbatim as the page's only urgent note (R3); it is the page's single h1, each stage root is an h2, and stage-internal content uses h3 — an outline that survives unchanged when R5 promotes a stage to its own page. Each stage closes with a lead into the next; the final stage closes the loop with a text-only share/return motion — an invitational closing line plus the bare page URL (the Open Graph metadata carries the WhatsApp preview), no share-button component, keeping the copy affordance in U5 the page's only interactive element. In-page navigation anchors for direct linking; each stage carries a small persistent stage label linking back to the top, so a reader arriving through a deep anchor has an immediate path to the opening question.
- **Test scenarios:**
  - Rendered page contains the four stages in order with their names.
  - The opening question appears verbatim (R2) and is the only h1; stage roots are h2 with internal content at h3.
  - Each stage ends with a visible lead to the next section (R4); anchors resolve; each stage's label links back to the top.
  - The closing share motion is text only — no share-button component in the built output.
- **Verification:** Rendered HTML inspected against R1, R2, R4.

### U4. Content: Sadar and Siap

- **Goal:** Full Bahasa Indonesia content for the realize and prepare stages.
- **Requirements:** R3, R6, R7, R8, R9. Quotes flow through U2 (R15–R17).
- **Dependencies:** U2, U3.
- **Files:** `src/components/stages/Sadar.astro`, `src/components/stages/Siap.astro`, `src/content/quotes/` entries.
- **Approach:**
  1. Sadar: the state of grace in plain relational language (R6); the five convictions of R7 woven through, each anchored by at least one sourced quote.
  2. Siap: an examination of conscience for the adult returner — marriage, children, work, honesty, worship — written for A1's register (R8); the full Doa Tobat (R9).
  3. Source candidates (final excerpts chosen and links verified at implementation): KGK 1855–1861 (mortal and venial sin), KGK 1996–2000 (sanctifying grace), KGK 1458 (frequent confession), Canon 989 and 991 (obligation and right), Canon 986 (pastors must provide confession when reasonably asked — the "not a bother" anchor), Evangelii Gaudium 3 (God never tires of forgiving), Lukas 15 (the prodigal son), saints per R14.
- **Execution note:** Content-first unit; the proof is the rendered page read against R6–R9, not unit tests.
- **Test scenarios:**
  - Each of the five convictions is present and each is backed by at least one Quote-component citation.
  - The examination of conscience addresses the adult returner's life domains.
  - The Doa Tobat appears in full.
  - Covers AE2 for every doctrinal claim in these stages.
- **Verification:** Content checklist against R6–R9; build and link checks pass.

### U5. Content: Pergi and Kembali

- **Goal:** The fear-dissolving walkthrough, Jakarta where-to-go, and the case for returning regularly.
- **Requirements:** R10, R11, R12, R13, R14. Covers AE1, AE3, F2.
- **Dependencies:** U2, U3.
- **Files:** `src/components/stages/Pergi.astro`, `src/components/stages/Kembali.astro`, `src/content/quotes/` entries.
- **Approach:**
  1. Pergi: the rite step by step — penitent's words, priest's words, absolution formula in full (R10), structured after the KAJ rite text with attribution; framed throughout as reassurance (R11) with source candidates KGK 1441, 1465–1466, Yohanes 20:22–23, and St. Faustina's Diary on Christ waiting in the confessional.
  2. Where-to-go (R12), rendered as continuous prose and lists inside Pergi's typographic flow — no cards or feature-grid layout: the Cathedral's standing Friday slot (state it with its source link; re-verify before publish), KAJ seasonal compilations with each link labeled with its season and year, and the copy-ready parish message (AE3) — one small inline script for copy-to-clipboard, selectable text as fallback (per Assumptions). On success the copy control shows a brief inline confirmation ("Disalin!" for about two seconds) announced via `aria-live="polite"`; on failure it falls back visibly to the selectable-text state rather than failing silently.
  3. Kembali: frequent confession (R13) — KGK 1458, John Paul II's Misericordia Dei, Reconciliatio et Paenitentia; the saints concentrated here (R14): John Vianney, Faustina, Josemaría Escrivá, Francis de Sales — each quote verified to a citable source or dropped.
- **Execution note:** Content-first unit; walkthrough wording must match the cited rite text, not paraphrase from memory.
- **Test scenarios:**
  - Covers AE1: the walkthrough contains the penitent's words, the priest's responses, and the absolution formula verbatim with its citation.
  - Covers AE3: the parish message is present and copyable; on success the control confirms with "Disalin!" announced politely to assistive tech; on clipboard failure it visibly falls back to selectable text; with JavaScript disabled it remains selectable plain text.
  - The Cathedral slot appears with its source link; seasonal links carry their season and year labels.
  - Every external link in these stages resolves; katolikkeren is included only if it resolves.
  - The where-to-go section renders as prose/list within the stage flow — no card grid in the built output.
- **Verification:** Content checklist against R10–R14; link check passes.

### U6. Launch polish and whole-page verification

- **Goal:** Whole-page integrity and an owner-facing note covering deployment and domain wiring.
- **Requirements:** Sweep of R1–R18; R19 documented as operational steps; Success Criteria.
- **Dependencies:** U4, U5.
- **Files:** `README.md`, `docs/deploy.md`.
- **Approach:**
  1. Full-page pass: every external link resolves; valid HTML; no author name anywhere; OG/WhatsApp preview checked; typography and spacing reviewed at mobile widths; page weight kept lean for 4G (no client JS beyond the single copy affordance).
  2. `docs/deploy.md`: Cloudflare Pages setup via private-repo integration or direct upload — the repository must remain private, since LICENSE and git history name the owner and sit outside R18's guarantee, which covers the published site — plus pengampunan.id apex configuration, pengampunan.com redirect (R19), the owner-side prerequisites (domain registration, .id identity documents), and a maintenance note: review the where-to-go seasonal links each Advent and Lent.
  3. README updated to describe the project honestly without naming the owner.
- **Test scenarios:**
  - Link sweep returns success for every external URL in the built page.
  - Grep of built output finds no author name (R18).
  - The built site renders correctly at 360px width.
- **Verification:** All checks pass; Definition of Done gates below.

---

## Verification Contract

| Gate | Command / check | Proves |
|---|---|---|
| Build | `npm run build` | Site compiles; quote schema (KTD2) validates every entry |
| Content integrity | Link sweep over built output (curl per external URL) | R16 links and R12 references resolve |
| Structure | Inspect built `index.html` | R1/R2/R4 structure, `lang="id"`, OG tags, zero unexpected JS |
| Anonymity | Grep built output for the owner's name | R18 holds |
| Smoke | `npm run preview` + mobile-width render | Page reads well on a phone; AE1/AE3 pass by inspection |
| Accessibility | Contrast + focus inspection of rendered page | 4.5:1 text contrast floor, visible focus on interactive elements (U1 tokens) |

No unit-test framework (KTD5). A deliberately invalid quote entry must fail the build — that negative check is part of U2's scenarios.

---

## Definition of Done

- All six units complete in dependency order; every R-ID satisfied or explicitly listed as deferred in Scope Boundaries.
- `npm run build` clean; quote schema enforced; link sweep passes.
- AE1, AE2, AE3 verified against the rendered page.
- No author name in the built output (R18).
- `docs/deploy.md` documents hosting (private-repo requirement included), domain, and redirect steps (R19) as owner-side actions, plus the Advent/Lent link-review cadence.
- Seasonal schedule links in the built page are current or labeled with their season and year.
- No dead-end or experimental code left in the tree from abandoned approaches.
- The plan file itself is unchanged by execution — progress is derived from git.
