import { userAgent, type NextRequest } from "next/server";
import { visits } from "@/lib/visits";

/** `total` is null when there is no number to show. */
const answer = (total: number | null) => Response.json({ total }, { headers: { "Cache-Control": "no-store" } });

export const dynamic = "force-dynamic";

/** The total so far. */
export async function GET() {
  return answer(await visits("get"));
}

/** Counts a visit. The browser asks once a day (`visit-counter.tsx`); nothing about the visitor is stored. */
export async function POST(req: NextRequest) {
  const outside = req.headers.get("sec-fetch-site") !== "same-origin";
  const robot = userAgent(req).isBot || /bot|crawl|spider|headless|lighthouse/i.test(req.headers.get("user-agent") ?? "");
  return answer(await visits(outside || robot ? "get" : "incr"));
}
