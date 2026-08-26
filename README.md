# MoonToast by StoryBloom Studios

MoonToast is StoryBloom Studios' working lab for cinematic children's animation
that preserves the warmth, texture, and soul of illustrated books.

The current flagship demo is **A Very Small Bear with a Very Large Umbrella**:
a gentle original story about courage, curiosity, and coming home with a larger
heart. A public-domain adaptation pipeline and community story vote remain a
parallel pathway for future MoonToast shorts.

## Current demo

The site now includes a playable 40-second visual animatic built from eight
timed story beats:

1. Bear leaves his familiar path.
2. The wind catches the umbrella.
3. Bear is lifted into the sky.
4. The world becomes enormous.
5. Pip lands on the umbrella.
6. Fear makes room for trust.
7. Bear asks, “Where does the wind go?”
8. Bear and Pip sail homeward.

## Creative source of truth

The production package lives in
[`story-queue/a-very-small-bear-with-a-very-large-umbrella`](./story-queue/a-very-small-bear-with-a-very-large-umbrella):

- `CHARACTER_BIBLE.md` — Bear and Pip design, performance, and invariants
- `STYLE_BIBLE.md` — medium, palette, umbrella, wind, home, camera, and motion
- `TEASER_STORYBOARD.md` — the timed 40-second cut and motion priorities
- `VOICE_MUSIC_TESTS.md` — audition sides, score sketches, motifs, and foley

Visual-development assets live in
[`public/assets/creative/bear-teaser`](./public/assets/creative/bear-teaser).

## Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Validation:

```bash
npm run lint
npm run build
```

## Next production pass

Record the voice audition sides, cut the preferred reads against the animatic,
add the `Paper & air` temp score and foley pass, then replace the three highest-
leverage held frames with controlled motion: paw grip, umbrella launch, and Pip's
landing.
