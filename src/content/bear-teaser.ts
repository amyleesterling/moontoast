export type TeaserFrame = {
  id: string;
  image: string;
  alt: string;
  duration: number;
  beat: string;
  caption: string;
  voice?: string;
  sound: string;
};

export const bearTeaserFrames: TeaserFrame[] = [
  {
    id: "familiar-path",
    image: "/assets/creative/bear-teaser/01-familiar-path.png",
    alt: "Bear walks a familiar mossy path near his warmly lit home as the wind begins to rise.",
    duration: 5,
    beat: "Cozy",
    caption: "Bear liked small things. Quiet paths. Knowing exactly where home was.",
    voice: "Bear was very small. His umbrella was very large.",
    sound: "Soft room-tone, three plucked strings, the first dry leaf skitter.",
  },
  {
    id: "grip",
    image: "/assets/creative/bear-teaser/02-grip.png",
    alt: "Bear tightens both paws around the umbrella handle while leaves stream past.",
    duration: 4,
    beat: "Warning",
    caption: "Then the wind found the path.",
    sound: "Scarf flutter, wood creak, low brushed drum entering like distant weather.",
  },
  {
    id: "lift",
    image: "/assets/creative/bear-teaser/03-lift.png",
    alt: "The enormous umbrella pulls a startled Bear off the ground.",
    duration: 5,
    beat: "Launch",
    caption: "And the umbrella remembered it had once dreamed of being a sail.",
    sound: "One comic intake of breath, umbrella snap, music lifts by a fifth.",
  },
  {
    id: "sky-river",
    image: "/assets/creative/bear-teaser/04-sky-river.png",
    alt: "Bear and the umbrella drift through an immense river of cloud and windblown leaves.",
    duration: 6,
    beat: "Awe",
    caption: "The world became enormous. Bear became even smaller.",
    sound: "Wide airy hush, bowed glass, no percussion; let the scale breathe.",
  },
  {
    id: "pip-lands",
    image: "/assets/creative/bear-teaser/05-pip-lands.png",
    alt: "Pip lands on the umbrella finial in the storm.",
    duration: 4,
    beat: "Hello",
    caption: "Someone else was traveling the same impossible road.",
    voice: "Pip: You can loosen your paws. A little.",
    sound: "Wingbeats, tiny claw tick, a warm woodwind answer to the storm motif.",
  },
  {
    id: "under-canopy",
    image: "/assets/creative/bear-teaser/06-under-canopy.png",
    alt: "Bear and Pip regard each other beneath the mustard umbrella canopy.",
    duration: 5,
    beat: "Trust",
    caption: "Fear made room for a question.",
    sound: "Storm muffles beneath canvas; melody reduces to two intimate notes.",
  },
  {
    id: "where-wind-goes",
    image: "/assets/creative/bear-teaser/07-where-wind-goes.png",
    alt: "Bear follows a luminous current of wind and leaves through the clouds.",
    duration: 6,
    beat: "Wonder",
    caption: "Where does the wind go?",
    voice: "Bear, almost whispering: Where does the wind go?",
    sound: "Near-silence before the question; then the main theme opens into three rising notes.",
  },
  {
    id: "homeward",
    image: "/assets/creative/bear-teaser/08-homeward.png",
    alt: "Bear and Pip glide toward Bear's amber-lit home beneath clearing clouds.",
    duration: 5,
    beat: "Homeward",
    caption: "Home was still there. Bear was simply bringing more sky back with him.",
    sound: "Theme resolves on felt piano, wind chime, gentle wingbeat into silence.",
  },
];

export const bearTeaserDuration = bearTeaserFrames.reduce(
  (total, frame) => total + frame.duration,
  0,
);
