import type { APIRoute } from "astro";
import { demoDestination } from "../lib/demo";

export const prerender = false;

export const GET: APIRoute = async () =>
  new Response(null, {
    status: 302,
    headers: {
      Location: await demoDestination(),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
