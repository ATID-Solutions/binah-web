import { expect, test } from "@playwright/test";
import { demoDestination } from "../src/lib/demo";

test("all demo links open the booking route without changing the chat or sales links", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  for (const url of ["/", "/modulos", "/modulo-crm", "/sectores", "/soluciones", "/agente-ia-ventas-whatsapp", "/nosotros", "/precios", "/en/privacy"]) {
    await page.goto(url);
    const links = page.locator("a").filter({ hasText: /Agendar demo|Book a demo/ });
    expect(await links.count()).toBeGreaterThanOrEqual(url === "/en/privacy" ? 2 : 3);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("href", "/agendar-demo");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    if (url === "/" || url === "/precios" || url === "/nosotros") {
      await expect(page.locator('main a[href^="https://wa.me/"]').first()).toBeAttached();
    }
  }
});

test("only a single matching public service can supply the booking handle", async () => {
  const demo = { name: "Demo Binah", handle: "demo-binah-example" };
  const other = { name: "Otro servicio", handle: "otro-example" };
  const catalog = (services: unknown[]) => demoDestination(async (url, init) => {
    expect(url).toBe("https://api.binah.co/api/query");
    expect(JSON.parse(String(init?.body))).toMatchObject({
      path: "calendar/publicBookingQueries:listPublicBookingServices", args: { slug: "binah" },
    });
    return Response.json({ status: "success", value: { services } });
  });
  expect(await catalog([other, demo])).toBe("https://app.binah.co/p/binah/agendar/demo-binah-example");
  for (const list of [[other], [demo, demo], [{ ...demo, handle: "../otro" }], []]) {
    expect(await catalog(list)).toContain("https://wa.me/");
  }
  for (const response of [new Response(null, { status: 503 }), Response.json({ status: "success", value: null })]) {
    expect(await demoDestination(async () => response)).toContain("https://wa.me/");
  }
  expect(await demoDestination(async () => { throw new Error("timeout"); })).toContain("https://wa.me/");
});
