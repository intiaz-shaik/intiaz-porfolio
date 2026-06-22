# Portrait-to-Video Prompt Template

Goal: animate a single still portrait into a short, premium, looping clip while keeping
the person's face 100% identical. Most quality problems come from the prompt allowing
too much motion or not forbidding distortion. Be explicit on both.

## Tool call shape
Use `generate_video` with:
- `references`: `["<absolute path to the original portrait>"]` (REQUIRED — this anchors the face)
- `aspect_ratio`: `landscape` (use `portrait` if you also need a tall mobile version)
- `duration_seconds`: `5`–`6`
- `generate_audio`: `false`
- `prompt`: the filled template below

## Prompt template (fill the `{...}` slots)

```
A photorealistic, premium cinematic shot of the exact {person} in the reference photograph.
CRITICAL: keep the face, facial features, {beard/clean-shaven}, {hairstyle}, skin tone,
expression, {clothing description} and pose 100% identical to the reference — do NOT alter,
morph, beautify, age, slim, or distort the face in any way. The subject stays still and natural.
The ONLY motion is a very slow, smooth camera dolly push-in toward the subject, plus barely
perceptible natural breathing and a faint, soft flicker of ambient light. Background: {describe
the real background, softly blurred}, with {gentle warm/cool} light from the {left/right}.
Realistic depth of field, film-grade color, calm and understated. Steady, locked, professional
cinematography — absolutely no warping, no melting, no extra limbs, no facial deformation,
no fast movement, no sudden cuts. Looks like a real video clip of the original photo.
No text, no captions, no logos.
```

## Non-negotiable phrases (always include)
- "keep the face ... 100% identical to the reference"
- "do NOT alter, morph, beautify, age, slim, or distort the face"
- "the ONLY motion is a very slow, smooth camera dolly push-in" (+ faint breathing + light flicker)
- "no warping, no melting, no extra limbs, no facial deformation, no fast movement"
- "no text, no captions, no logos"

## Verify, don't guess
After generating, run:
```
manus-analyze-video <clip.mp4> "Describe the clip. Does the man's/woman's face stay natural and
undistorted throughout (no morphing, melting, deformation)? Is the motion subtle and clean?
Rate overall visual quality 1-10 and list any artifacts."
```
Accept only if the face is reported natural/undistorted AND quality >= 8.

## Failure modes → fixes
- Face morphs / "uncanny" drift → add/repeat the distortion bans; shorten duration; reduce motion to push-in only.
- Too much head/body movement → remove "breathing"; state "subject remains completely still".
- Looks fake/over-stylized → add "photorealistic", "film-grade color", remove dramatic relighting words.
- Visible loop jump → request a slow continuous push-in (no orbit/return); a slight cross-fade in CSS can hide seams.

## Optional: stylized re-grade
If the brand wants a different mood than the original photo (e.g. dark "ops"/cyberpunk),
add tone words ("near-black background, cool cyan rim light, warm key on the face") — but
keep ALL the face-preservation bans. Generate a tone variant rather than re-shooting motion.
