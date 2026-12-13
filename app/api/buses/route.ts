import { STM_VEHICLES_URL, parseBusFeed } from "@/lib/stm-buses";

// Live STM bus positions (ADR 0076), cached for 30 seconds so every map viewer shares one STM
// request. Uses the server-only STM_API_KEY; without it, or if the feed fails, the list is empty.
export const revalidate = 30;

export async function GET() {
  const key = process.env.STM_API_KEY?.trim();
  if (!key) return Response.json({ buses: [] });
  try {
    const res = await fetch(STM_VEHICLES_URL, { headers: { apiKey: key }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`STM vehicles: ${res.status}`);
    const buses = parseBusFeed(new Uint8Array(await res.arrayBuffer()), Math.floor(Date.now() / 1000));
    return Response.json({ buses: buses ?? [] });
  } catch {
    return Response.json({ buses: [] });
  }
}
