import { parseBixi } from "@/lib/transit";

// BIXI station availability from its public GBFS feeds, cached for a minute so the map doesn't
// send each visitor's request to BIXI. Fails soft: an empty list hides the layer's stations.
export const revalidate = 60;

const FEED = "https://gbfs.velobixi.com/gbfs/en";

export async function GET() {
  try {
    const [info, status] = await Promise.all(
      ["station_information", "station_status"].map(async (name) => {
        const res = await fetch(`${FEED}/${name}.json`, { signal: AbortSignal.timeout(8000) });
        if (!res.ok) throw new Error(`${name}: ${res.status}`);
        return res.json();
      }),
    );
    return Response.json({ stations: parseBixi(info, status) });
  } catch {
    return Response.json({ stations: [] });
  }
}
