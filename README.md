# NEXORA — The Art of Digital Experiences

A multi-page Luxury Noir creative developer portfolio combining British bespoke tailoring discipline, Victorian London chiaroscuro atmosphere, luxury editorial typography, and an integrated **Osamu Dazai** visual motif.

---

## Architecture & Routes (16 Real Pages)

1. **`/` — Home**: Cinematic loading curtain, asymmetric desktop & vertical mobile hero with Dazai portrait, London live clock, statistics, Watch Intro director's reel modal, featured works, about preview, and contact invitation.
2. **`/about` — About**: Biography, creative ethos, Three Laws of NEXORA, and editable profile readout.
3. **`/projects` — Projects**: Filterable & searchable project gallery with Grid/List view switcher.
4. **`/projects/:slug` — Project Details**: Full case studies (`the-velvet-ledger`, `yokohama-noir-archive`, `thames-tourbillon-chronograph`, `whitechapel-midnight-chronicle`, `crimson-cipher-engine`, `obsidian-design-tokens`) with previous/next plate navigation.
5. **`/skills` — Skills**: Interactive capability inspector, SVG discipline radar chart, and category filter.
6. **`/experience` — Experience**: Animated vertical studio chronicle with expandable chapter highlights.
7. **`/services` — Services**: Bespoke offering cards with deliverable previews and timelines.
8. **`/services/:slug` — Service Details**: 4-phase craft workflow, FAQ accordion, and pre-selected inquiry CTA.
9. **`/blog` — Editorial Blog**: *The Noir Dispatch* articles with category pills and search.
10. **`/blog/:slug` — Essay Reader**: Drop-cap editorial reading canvas, pull quotes, audio trigger, and related essays.
11. **`/playground` — Playground**:
    - *The Yokohama Cipher*: 4-seal Mastermind-style Dazai deduction mini-game.
    - *Midnight Pendulum*: 60 FPS horology timing game with persisted high-streak score.
    - *Live Editorial Tension Study*: Real-time letter tracking & vignette calibrator.
12. **`/lab` — Interactive Lab**:
    - Real-time Three.js WebGL 3D Obsidian Monolith / Torus Knot / Calibre sculpture with live rim light, spin, wireframe, and mist density controls.
    - Interactive Fountain Nib Ink Canvas with PNG export.
13. **`/guestbook` — Guestbook**: Velvet Register with seal selection, filter pills, applause reactions, and `localStorage` persistence (transparently documented as local demonstration mode).
14. **`/contact` — Contact**: Validated inquiry form, service auto-preselection (`?service=...`), copyable email, JSON brief download, `mailto:` fallback, and API adapter support.
15. **`/dossier` — Crimson Dossier**: Design token matrix, Dazai motif archive, and secret Track IV unlock.
16. **`/404` & `*` — Custom 404**: Atmospheric missing-archive page.

---

## Interactive Features

- **Procedural Web Audio Deck**: 4 original synthesized ambient noir tracks (no external MP3 dependencies) with live FFT frequency visualizer, seek bar, volume slider, mute, and persistent playback across pages.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant search across all routes, case studies, blog essays, theme toggle, audio controls, and hidden commands.
- **Interactive Noir Terminal (`~` or `Ctrl+~`)**: Working commands (`help`, `ls`, `cd <route>`, `whoami`, `theme dark|light`, `music play|pause|next`, `dazai`, `quote`, `time`, `clear`).
- **Dual Polarity Theme Switcher**: Obsidian Noir (`#080808`) and Warm Ivory Editorial (`#F3EDE3`) persisted in `localStorage`.
- **Desktop Custom Cursor**: Enabled only on `(pointer: fine)` non-reduced-motion devices; gracefully omitted on touch screens.
- **Hidden Easter Eggs**: Click the footer crest 3 times, type `dazai` in the terminal, search `no longer human` in Command Palette, solve the Yokohama Cipher, or enter the Konami sequence (`↑↑↓↓←→←→BA`).

---

## Customizing Your Information

All personal identity, studio metrics, social URLs, and quotes are centralized for quick editing:

- **`src/config/siteConfig.ts`** — Name, role, location, bio, email, social handles, metrics, and quotes.
- **`src/data/projects.ts`** — Project case studies.
- **`src/data/experience.ts`** — Timeline entries.
- **`src/data/services.ts`** — Service offerings & FAQs.
- **`src/data/blog.ts`** — Editorial articles.

### Backend Integration (Optional)

By default, Guestbook and Contact run transparently in local browser mode (`localStorage` / downloadable JSON brief + `mailto:`). To connect a remote inquiry API, define:

```env
VITE_NEXORA_API_URL=https://your-api.example.com
```

See `src/services/dispatchAdapter.ts` for payload details.

---

## Local Development

### Prerequisites

- Node.js **18+** (tested with Node 26)
- npm **9+**

### Installation & Commands

```bash
npm install
npm run dev
```

Build for production & preview locally:

```bash
npm run typecheck
npm run build
npm run preview
```
