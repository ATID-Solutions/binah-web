import { waUrl, WA_MESSAGES } from "../components/binah/whatsapp";

export const demoHref = "/agendar-demo";

export const opensNewTab = (href: string) =>
  href === demoHref || /^(https?:|mailto:|tel:)/i.test(href);

// Resolve only on a demo click. The public catalog owns the service handle.
// A missing or ambiguous demo should still let the visitor reach the team.
export async function demoDestination(request = fetch): Promise<string> {
  const fallback = waUrl(WA_MESSAGES.demo);
  try {
    const response = await request("https://api.binah.co/api/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "calendar/publicBookingQueries:listPublicBookingServices",
        args: { slug: "binah" },
        format: "json",
      }),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return fallback;
    const result = await response.json();
    const services = result?.value?.services;
    if (result?.status !== "success" || !Array.isArray(services)) return fallback;
    const demos = services.filter((service) => service?.name === "Demo Binah");
    const handle = demos[0]?.handle;
    if (demos.length !== 1 || typeof handle !== "string" || !/^[a-z0-9-]+$/.test(handle)) return fallback;
    return `https://app.binah.co/p/binah/agendar/${handle}`;
  } catch {
    return fallback;
  }
}
