# Intiaz Shaik — Portfolio Design Brief

Reference inspiration: Sábana Studio (cinematic, dark, large-type, immersive scroll), plus Apple / Linear / Vercel polish. Subject domain: **Cyber Security**.

## Three Stylistic Approaches

### 1. "Encrypted" — Terminal Noir
A near-black command-line world where content decrypts into view, monospace meets editorial serif, and a single signal-green accent pulses like a live terminal cursor.
Probability: 0.04

### 2. "Blue Hour Recon" — Cinematic Security Ops
A deep midnight-navy cinematic stage lit by a single electric-cyan beam; HUD-style overlays, scanline grain, and slow parallax create the feeling of a calm operator inside a security operations center.
Probability: 0.07

### 3. "Glass Cathedral" — Luxury Glassmorphism
Frosted glass panels floating over an aurora gradient, ultra-light type, jewel-tone reflections — premium but more fashion than security.
Probability: 0.03

---

## CHOSEN APPROACH: #2 — "Blue Hour Recon" (Cinematic Security Ops)

A calm, confident, cinematic dark experience that frames a cyber-security operator. Not noisy "hacker" cliché — it is the quiet, premium, in-control side of security. Think a film about a SOC at 3am: dark, focused, one cold beam of light.

### Design Movement
Cinematic dark UI + operational HUD minimalism. Influences: Awwwards cinematic portfolios, Linear's precision, Apple's restraint, the muted instrumentation of a security operations center.

### Core Principles
1. **Calm over chaos** — restraint, generous negative space, slow deliberate motion. Confidence, not flashing-green-matrix noise.
2. **One beam of light** — a single cyan light source defines depth; everything else recedes into near-black.
3. **Operational honesty** — small monospace metadata labels (coordinates, status, IDs) frame content like a real instrument readout.
4. **Editorial scale** — oversized display headlines as the primary structural device; whitespace does the heavy lifting.

### Color Philosophy
Near-black is the canvas of focus (a darkened operations room). A single **electric cyan** is the "signal" — used sparingly so it always means something (active, verified, live). A warm desaturated off-white is the human/light counterpoint (echoing the cream jacket in his portrait). Emotional intent: trust, precision, quiet authority.
- Base: `#05070A` (ink) → `#0A0E14` (panel)
- Signal: `#35E0F0` / cyan, with a secondary deeper `#1B9CC4`
- Warm light: `#EDE7DA` (bone) for human warmth
- Muted text: cool gray `#7C8794`

### Layout Paradigm
Asymmetric, left-anchored editorial columns with a persistent thin left rail of monospace metadata + scroll progress. NOT centered hero cards. Sections break the grid: full-bleed hero, off-center timeline spine, horizontal-scroll projects gallery, masonry-ish certifications. A fixed corner HUD (status + section index) anchors the "operator" feeling.

### Signature Elements
1. **The Beam & Scanlines** — a soft cyan radial beam behind the hero portrait + a very subtle moving scanline/grain overlay across the whole site.
2. **Monospace HUD tags** — tiny labels like `// SEC.01`, `STATUS: ACTIVE`, `LAT 16.50°N` framing sections and the fixed corner readout.
3. **Decrypt-in text** — headlines/labels briefly resolve from scrambled glyphs to final text on first view (used sparingly on key headers).

### Interaction Philosophy
Custom cursor as a thin reticle/crosshair that grows and "locks on" over interactive targets. Hover reveals via clip-path wipes (like a scanner sweeping). Everything reacts but never bounces — motion is smooth, weighted, intentional.

### Animation
- Smooth scroll (Lenis-style feel via lightweight implementation) for cinematic momentum.
- Scroll-triggered reveals: clip-path wipe + slight upward translate (24px) + opacity, ~600ms, ease-out `cubic-bezier(0.23,1,0.32,1)`. Stagger 40–70ms.
- Hero: portrait fades up, beam blooms, headline decrypts, metadata types in.
- Projects: horizontal scroll-jacked gallery with parallax depth.
- Counters animate up when in view. Timeline spine draws as you scroll.
- Respect `prefers-reduced-motion`.

### Typography System
- Display: **Clash Display** (or **Space Grotesk** fallback) — bold, wide, cinematic headlines, often uppercase + tight tracking.
- Body: **Geist Sans** / **Satoshi** — clean, neutral, modern.
- Mono (HUD/metadata): **Space Mono** / **JetBrains Mono** — for tags, IDs, labels, coordinates.
NOT Inter as the primary face. Massive type scale: hero ~clamp(3.5rem, 12vw, 11rem).

### Brand Essence
Quiet authority in cyber security. For recruiters, partners, and students who want a mentor and operator who is precise, current, and trustworthy. Personality: **precise, cinematic, trustworthy**.

### Brand Voice
Direct, confident, low-ego, technical-but-human. Headlines are short declaratives. Microcopy uses operational framing.
- Example line 1: "I break systems so they can't be broken."
- Example line 2: "Security isn't a feature. It's the discipline." 
(Ban: "Welcome to my website", "Get started today".)

### Wordmark & Logo
A monogram mark: a stylized shield/aperture formed from an "I" + "S" crosshair — a thin-line geometric reticle enclosing the initials. Cyan on transparent. Used in header + favicon. Wordmark sets "INTIAZ SHAIK" in Clash Display uppercase with a cyan `//` prefix as a signature.

### Signature Brand Color
Electric cyan `#35E0F0` — the single "signal" color, ownable and unmistakable against near-black.

## Style Decisions
(Reserved for accepted style-review amendments.)

- Every major section MUST carry an operational HUD cue (coordinates, status, section ID, scan/rule framing, instrument metadata) so the SOC interface language persists beyond the hero.
- Project, experience, and certification blocks should read as intelligence/readout surfaces — hierarchy from scale, depth, mono metadata, and cyan "signal" moments — not generic rounded portfolio cards.
- The wordmark must always combine the cyan `//` prefix, uppercase display lettering, and the thin-line I/S reticle monogram, recognizable even at small header scale.
- Cyan is reserved for verified/active/live status, key numerals, section IDs, and primary actions — instrumentation, not decoration.
