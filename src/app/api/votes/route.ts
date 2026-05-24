import { NextResponse } from "next/server";
import { getVoteSnapshot, recordVote } from "@/lib/vote-store";

export async function GET() {
  return NextResponse.json({
    mode: "preview",
    stories: getVoteSnapshot(),
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    storyId?: string;
    previousStoryId?: string | null;
  };

  if (!body.storyId) {
    return NextResponse.json(
      { error: "Missing storyId" },
      { status: 400 },
    );
  }

  try {
    const stories = recordVote(body.storyId, body.previousStoryId);

    return NextResponse.json({
      mode: "preview",
      stories,
      activeStoryId: body.storyId,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid story selection" },
      { status: 400 },
    );
  }
}
