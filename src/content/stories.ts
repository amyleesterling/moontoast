export type StoryCandidate = {
  id: string;
  title: string;
  author: string;
  firstPublished: number;
  shortPitch: string;
  adaptationAngle: string;
  sourceUrl: string;
};

export const storyCandidates: StoryCandidate[] = [
  {
    id: "alice-in-wonderland",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    firstPublished: 1865,
    shortPitch:
      "A dreamlike descent into a comic, surreal world of impossible rules and unforgettable characters.",
    adaptationAngle:
      "Ideal for painterly worldbuilding, elastic motion, and playful scene transitions.",
    sourceUrl: "https://www.gutenberg.org/ebooks/11",
  },
  {
    id: "peter-rabbit",
    title: "The Tale of Peter Rabbit",
    author: "Beatrix Potter",
    firstPublished: 1902,
    shortPitch:
      "A mischievous little rabbit ignores good advice and barrels into a garden full of trouble.",
    adaptationAngle:
      "Perfect for watercolor texture, chase-comedy timing, and gentle narration.",
    sourceUrl: "https://www.gutenberg.org/ebooks/14838",
  },
  {
    id: "wind-in-the-willows",
    title: "The Wind in the Willows",
    author: "Kenneth Grahame",
    firstPublished: 1908,
    shortPitch:
      "Riverbank friendships, moonlit journeys, and one gloriously chaotic toad in a motorcar.",
    adaptationAngle:
      "Rich atmosphere, cozy British landscapes, and ensemble-character charm.",
    sourceUrl: "https://www.gutenberg.org/ebooks/289",
  },
  {
    id: "secret-garden",
    title: "The Secret Garden",
    author: "Frances Hodgson Burnett",
    firstPublished: 1911,
    shortPitch:
      "A lonely child discovers a locked garden and slowly helps a whole household come back to life.",
    adaptationAngle:
      "Strong emotional arc, seasonal transformation, and lyrical environment design.",
    sourceUrl: "https://www.gutenberg.org/ebooks/17396",
  },
];
