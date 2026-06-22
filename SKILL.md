---
name: cinematic-portrait-hero
description: Build a premium full-screen "video hero" landing/portfolio section where the looping background is a cinematic clip animated from a single user portrait photo (the person's face kept identical), overlaid with glassmorphism navigation and bottom-aligned editorial content. Use when a user provides a personal/portrait photo and wants a hero like Aurai/Awwwards-style video heroes for a portfolio, personal site, agency, founder page, or "about me" landing, or asks to "animate my photo into the hero" / "make a video from my picture for the background".
---

# Cinematic Portrait Video Hero

Turn ONE portrait photo into a full-screen, glassmorphism video hero. The signature
move is generating a short looping clip from the user's own photo with the face kept
exactly the same, then layering glass UI and bottom-aligned editorial copy on top.

## When to use
- User supplies a portrait (selfie, headshot, studio photo) and wants a striking hero.
- User references "Aurai-style", a video-background hero, or "animate my photo".
- Building a portfolio / personal / founder / agency landing hero.

## Critical rule: never alter the face
The single most important constraint. The user wants THEIR face, not a lookalike.
- Always pass the original photo as a reference to the video generator.
- The prompt MUST explicitly forbid morphing/beautifying/aging/distortion and limit
  motion to a slow camera push-in + faint breathing + ambient light flicker.
- See `references/video-prompt.md` for the proven prompt template and the failure
  modes to avoid. This is where most credits get wasted — get it right in one pass.

## Workflow

### 1. Collect & prep the photo
- Get the highest-resolution version of the portrait.
- Note the subject's position in frame (left/center/right) — it drives `object-position`.
- Optionally produce a re-lit/wider still as a fallback poster (`generate_image`), but
  this is optional; the original photo also works as the poster.

### 2. Generate the looping clip (the careful step)
- Read `references/video-prompt.md` and fill the template with this subject's details
  (clothing, hair, beard, background, lighting).
- Generate a 5–6s landscape clip, `generate_audio: false`, with the photo as reference.
- ALWAYS verify before wiring in: run
  `manus-analyze-video <path> "Does the face stay natural and undistorted? Rate quality 1-10, list artifacts."`
  If the face morphs/melts or quality < 8, strengthen the "do NOT distort" wording,
  reduce motion, and regenerate. Do not ship a bad clip.
- Keep clips short and motion minimal — this looks more premium AND avoids re-rolls.

### 3. Wire it into the hero
- Upload the clip: `manus-upload-file --webdev hero-clip.mp4` → use the returned
  `/manus-storage/...` path. Never reference local paths in webdev code.
- Use `templates/VideoHero.tsx` as the starting structure. It already implements:
  `<video autoPlay loop muted playsInline poster>` with a still fallback image
  underneath, responsive `object-position`, a glass nav pill + hamburger menu, a
  right-side pill CTA, a bottom-aligned heading, an email-input pill with inline
  submit, and feature pills (mobile + desktop placements).
- Replace all placeholder copy/links/handlers with the user's real content.

### 4. Legibility & contrast (do not skip)
- Video brightness varies frame to frame, so guarantee text contrast with overlays:
  a left-anchored radial darkening + a bottom-to-top gradient behind the copy column.
  Both are in the template; tune opacity to the specific clip.
- Keep secondary text at ~70% opacity, borders at `white/10`, glass at `bg-black/25–40`
  with `backdrop-blur-md`/`backdrop-blur-xl`.

### 5. Coexist with an existing sticky nav
- If the page already has a global sticky header, hide it while over the hero and
  slide/fade it in on scroll (e.g. `-translate-y-full opacity-0 pointer-events-none`
  until `window.scrollY > 40`). Otherwise two navs stack at the top.

## Design defaults (override to match brand)
- Dark, near-black canvas; reserve ONE accent color for signal/CTA moments.
- Display font for the oversized heading, clean sans for body/UI (avoid all-Inter).
- Rounded-full for buttons/inputs, rounded-2xl for glass containers.
- Motion under 300ms with a snappy ease-out; buttons `active:scale-[0.97]`.

## Cost & honesty
- Video generation is expensive; minimize re-rolls by nailing the prompt first and
  verifying with `manus-analyze-video` rather than judging by eye.
- If the user raises credits/billing, do not estimate or promise anything — direct
  them to https://help.manus.im.
