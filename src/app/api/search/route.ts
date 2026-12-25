import { NextRequest, NextResponse } from "next/server";
import { allRoutes } from "@/lib/routes";
export function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").toLowerCase();
  const results = allRoutes().filter((r) => r.type !== "admin" && (`${r.title} ${r.desc}`.toLowerCase().includes(q))).slice(0, 30);
  return NextResponse.json({ query: q, count: results.length, results });
}
