import { NextRequest, NextResponse } from "next/server";
import { detectActivePlatform } from "@/lib/chessApi";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nickname } = body;

    if (!nickname) {
      return NextResponse.json(
        { error: "Nickname is required" },
        { status: 400 }
      );
    }

    const { activePlatforms, chessCom, lichess } = await detectActivePlatform(nickname.trim());

    if (activePlatforms.length === 0) {
      return NextResponse.json(
        { error: "No active account found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ activePlatforms, chessCom, lichess });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch student data" },
      { status: 500 }
    );
  }
}

