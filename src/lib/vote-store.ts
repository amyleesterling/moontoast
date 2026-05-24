import { storyCandidates } from "@/content/stories";

declare global {
  var __moontoastVotes:
    | Record<string, number>
    | undefined;
}

function createInitialVoteMap() {
  return Object.fromEntries(storyCandidates.map((story) => [story.id, 0]));
}

function ensureVoteMap() {
  if (!global.__moontoastVotes) {
    global.__moontoastVotes = createInitialVoteMap();
  }

  return global.__moontoastVotes;
}

export function getVoteSnapshot() {
  const votes = ensureVoteMap();

  return storyCandidates.map((story) => ({
    ...story,
    votes: votes[story.id] ?? 0,
  }));
}

export function recordVote(storyId: string, previousStoryId?: string | null) {
  const votes = ensureVoteMap();
  const validIds = new Set(storyCandidates.map((story) => story.id));

  if (!validIds.has(storyId)) {
    throw new Error("Invalid story id");
  }

  if (
    previousStoryId &&
    previousStoryId !== storyId &&
    validIds.has(previousStoryId)
  ) {
    votes[previousStoryId] = Math.max(0, (votes[previousStoryId] ?? 0) - 1);
  }

  if (previousStoryId !== storyId) {
    votes[storyId] = (votes[storyId] ?? 0) + 1;
  }

  return getVoteSnapshot();
}
