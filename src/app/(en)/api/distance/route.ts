import { NextResponse } from "next/server";

/*
 * Driving distance between two points, in road miles.
 *
 * GET /api/distance?from=LAT,LON&to=LAT,LON
 *   -> { miles: number, source: "road" | "estimate" }
 *
 * "road" comes from the OSRM routing engine (real driving route).
 * If routing is unavailable, we fall back to the straight-line distance
 * multiplied by a road factor (US interstate routes run ~8-17% longer than
 * the straight line; 1.15 is the average we measured on common ACT routes),
 * so the calculator never shows the old, too-short straight-line number.
 */

const ROAD_FACTOR = 1.15;
const OSRM = "https://router.project-osrm.org/route/v1/driving";

function parsePoint(raw: string | null): [number, number] | null {
  if (!raw) return null;
  const [lat, lon] = raw.split(",").map(Number);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return [lat, lon];
}

function straightLineMiles([lat1, lon1]: [number, number], [lat2, lon2]: [number, number]) {
  const R = 3958.8;
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const from = parsePoint(searchParams.get("from"));
  const to = parsePoint(searchParams.get("to"));
  if (!from || !to) {
    return NextResponse.json({ error: "from and to must be LAT,LON" }, { status: 400 });
  }

  const cache = { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" };

  try {
    const url = `${OSRM}/${from[1]},${from[0]};${to[1]},${to[0]}?overview=false`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000), next: { revalidate: 86400 } });
    if (res.ok) {
      const data = await res.json();
      const meters = data?.routes?.[0]?.distance;
      if (typeof meters === "number" && meters > 0) {
        return NextResponse.json({ miles: Math.round(meters / 1609.344), source: "road" }, { headers: cache });
      }
    }
  } catch {
    // fall through to the estimate
  }

  return NextResponse.json(
    { miles: Math.round(straightLineMiles(from, to) * ROAD_FACTOR), source: "estimate" },
    { headers: { "Cache-Control": "public, s-maxage=600" } }
  );
}
