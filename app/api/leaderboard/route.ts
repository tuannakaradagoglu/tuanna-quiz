import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export interface LeaderboardEntry {
  id: string;
  fullName: string;
  score: number;
  correctCount: number;
  percentage: number;
  date: string;
}

// Global in-memory storage fallback for local development or missing env vars
declare global {
  // eslint-disable-next-line no-var
  var _tuannaLeaderboardStore: LeaderboardEntry[] | undefined;
}

if (!globalThis._tuannaLeaderboardStore) {
  globalThis._tuannaLeaderboardStore = [];
}

// Initialize Upstash Redis instance
function getRedisClient(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (url && token) {
    return new Redis({ url, token });
  }

  try {
    return Redis.fromEnv();
  } catch {
    return null;
  }
}

const REDIS_KEY = "leaderboard";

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

// Fetch current leaderboard from Upstash Redis (or memory fallback)
async function getLeaderboardFromRedis(): Promise<LeaderboardEntry[]> {
  const redis = getRedisClient();

  if (redis) {
    try {
      const data = await redis.get<LeaderboardEntry[]>(REDIS_KEY);
      if (Array.isArray(data)) {
        const cleaned = filterTestEntries(data);
        cleaned.sort((a, b) => b.score - a.score);
        return cleaned;
      }
    } catch (error) {
      console.error("Upstash Redis get error:", error);
    }
  }

  const memoryStore = globalThis._tuannaLeaderboardStore || [];
  const cleaned = filterTestEntries(memoryStore);
  cleaned.sort((a, b) => b.score - a.score);
  return cleaned;
}

// Save leaderboard to Upstash Redis (and memory fallback)
async function saveLeaderboardToRedis(entries: LeaderboardEntry[]): Promise<boolean> {
  const cleaned = filterTestEntries(entries);
  cleaned.sort((a, b) => b.score - a.score);

  globalThis._tuannaLeaderboardStore = cleaned;

  const redis = getRedisClient();
  if (redis) {
    try {
      await redis.set(REDIS_KEY, cleaned);
      return true;
    } catch (error) {
      console.error("Upstash Redis set error:", error);
    }
  }

  return true;
}

// GET /api/leaderboard - Fetch global leaderboard
export async function GET() {
  try {
    const leaderboard = await getLeaderboardFromRedis();
    return NextResponse.json({ success: true, leaderboard });
  } catch (error) {
    console.error("GET /api/leaderboard error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}

// POST /api/leaderboard - Save score to global leaderboard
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

    const currentLeaderboard = await getLeaderboardFromRedis();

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

    currentLeaderboard.push(newEntry);
    await saveLeaderboardToRedis(currentLeaderboard);

    const updatedLeaderboard = await getLeaderboardFromRedis();
    return NextResponse.json({ success: true, leaderboard: updatedLeaderboard });
  } catch (error) {
    console.error("POST /api/leaderboard error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save score entry" },
      { status: 500 }
    );
  }
}
