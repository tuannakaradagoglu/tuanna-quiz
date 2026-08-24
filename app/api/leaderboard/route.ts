import { NextResponse } from "next/server";

export interface LeaderboardEntry {
  id: string;
  fullName: string;
  score: number;
  correctCount: number;
  percentage: number;
  date: string;
}

// Global in-memory storage fallback for local development or when Redis env vars are not set
declare global {
  // eslint-disable-next-line no-var
  var _tuannaLeaderboardStore: LeaderboardEntry[] | undefined;
}

if (!globalThis._tuannaLeaderboardStore) {
  globalThis._tuannaLeaderboardStore = [];
}

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = "tuanna_quiz_leaderboard";

// Filter out test entries if any
function filterTestEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return entries.filter((entry) => {
    const lowerName = (entry.fullName || "").toLowerCase().trim();
    return (
      lowerName !== "" &&
      !lowerName.includes("şeyma") &&
      !lowerName.includes("seyma") &&
      !lowerName.includes("tuanna")
    );
  });
}

// Read leaderboard from Vercel KV / Upstash Redis API or memory fallback
async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  if (REDIS_URL && REDIS_TOKEN) {
    try {
      const response = await fetch(`${REDIS_URL}/get/${REDIS_KEY}`, {
        headers: {
          Authorization: `Bearer ${REDIS_TOKEN}`,
        },
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        let rawResult = data.result;
        if (typeof rawResult === "string") {
          try {
            rawResult = JSON.parse(rawResult);
          } catch {
            // rawResult might already be parsed or invalid
          }
        }
        if (Array.isArray(rawResult)) {
          const cleaned = filterTestEntries(rawResult);
          cleaned.sort((a, b) => b.score - a.score);
          return cleaned;
        }
      }
    } catch (error) {
      console.error("Error reading from Vercel KV / Upstash Redis:", error);
    }
  }

  // Fallback to in-memory store
  const memoryStore = globalThis._tuannaLeaderboardStore || [];
  const cleaned = filterTestEntries(memoryStore);
  cleaned.sort((a, b) => b.score - a.score);
  return cleaned;
}

// Save leaderboard to Vercel KV / Upstash Redis API and memory store
async function saveLeaderboard(entries: LeaderboardEntry[]): Promise<boolean> {
  const cleaned = filterTestEntries(entries);
  cleaned.sort((a, b) => b.score - a.score);

  // Always update in-memory fallback store
  globalThis._tuannaLeaderboardStore = cleaned;

  if (REDIS_URL && REDIS_TOKEN) {
    try {
      const response = await fetch(REDIS_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${REDIS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["SET", REDIS_KEY, JSON.stringify(cleaned)]),
        cache: "no-store",
      });
      return response.ok;
    } catch (error) {
      console.error("Error writing to Vercel KV / Upstash Redis:", error);
    }
  }

  return true;
}

// GET /api/leaderboard - Get current global leaderboard
export async function GET() {
  try {
    const leaderboard = await getLeaderboard();
    return NextResponse.json({ success: true, leaderboard });
  } catch (error) {
    console.error("GET Leaderboard Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}

// POST /api/leaderboard - Save new score entry to global leaderboard
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, score, correctCount, percentage, date } = body;

    if (!fullName || typeof score !== "number") {
      return NextResponse.json(
        { success: false, error: "Invalid score data provided" },
        { status: 400 }
      );
    }

    const currentLeaderboard = await getLeaderboard();

    // Create new leaderboard entry
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString() + "-" + Math.random().toString(36).substring(2, 7),
      fullName: fullName.trim(),
      score: Number(score),
      correctCount: Number(correctCount || 0),
      percentage: Number(percentage || 0),
      date:
        date ||
        new Date().toLocaleDateString("tr-TR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
    };

    // Append and save updated leaderboard
    currentLeaderboard.push(newEntry);
    await saveLeaderboard(currentLeaderboard);

    // Return updated leaderboard
    const updatedLeaderboard = await getLeaderboard();
    return NextResponse.json({ success: true, leaderboard: updatedLeaderboard });
  } catch (error) {
    console.error("POST Leaderboard Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save score entry" },
      { status: 500 }
    );
  }
}
