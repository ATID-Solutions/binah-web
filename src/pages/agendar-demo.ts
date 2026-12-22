import type { APIRoute } from "astro";
import { demoDestination } from "../lib/demo";

export const prerender = false;

// Share concurrent lookups without caching a visitor's redirect in their browser.
let cached: { until: number; destination: Promise<string> } | undefined;

export const GET: APIRoute = async () => {
  const now = Date.now();
  if (!cached || cached.until <= now) {
    const destination = demoDestination();
    cached = { until: now + 10_000, destination };
    const url = await destination;
    if (cached.destination === destination && url.startsWith("https://app.binah.co/")) {
      cached.until = now + 60_000;
    }
  }
  return new Response(null, {
    status: 302,
    headers: {
      Location: await cached.destination,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
};
