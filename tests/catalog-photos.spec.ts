import { expect, test, type Locator } from "@playwright/test";
import { BINAH_MODULES } from "../src/components/binah/modules";
import { sectors } from "../src/data/sectors";

const origin = "https://binah.co";
const catalogs = [
  { directory: "/modulos", paths: BINAH_MODULES.map((m) => m.href) },
  { directory: "/sectores", paths: sectors.map((s) => s.path) },
];

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
});

async function checkImage(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("width", /^[1-9]\d*$/);
  await expect(image).toHaveAttribute("height", /^[1-9]\d*$/);
  await expect(image).toHaveAttribute("srcset", /\d+w,.*\d+w/);
  await expect(image).toHaveAttribute("sizes", /\S/);
  return image.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    return img.src;
  });
}

for (const { directory, paths } of catalogs) {
  test(`${directory} cards, hero backgrounds and link previews have distinct, working images`, async ({
    page,
    request,
  }) => {
    const photos = new Set<string>();
    const previews = new Set<string>();
    for (const path of [directory, ...paths]) {
      await page.goto(path);
      const hero = page.locator(".ph-panel img");
      photos.add(await checkImage(hero));
      await expect(hero).toHaveAttribute("alt", "");
      await expect(hero).toHaveAttribute("fetchpriority", "high");
      await expect(page.locator(".ph-location")).toContainText("Recreación con IA");

      const preview = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
      expect(new URL(preview).origin).toBe(origin);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", preview);
      const response = await request.get(new URL(preview).pathname);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toMatch(/^image\//);
      previews.add(preview);

      if (path === directory) {
        await expect(page.getByText(/Las imágenes son recreaciones/)).toBeVisible();
        for (const href of paths) {
          const link = page.locator(`main a[href="${href}"]:has(.catalog-photo)`);
          const card = link.locator(".catalog-photo");
          photos.add(await checkImage(card));
          const sector = sectors.find((s) => s.path === href);
          await expect(card).toHaveAttribute("alt", sector?.cardAlt ?? /\S/);
          await expect(link).toHaveAccessibleName(await link.locator("h2").innerText());
        }
      }
    }
    expect(photos.size).toBe(2 * paths.length + 1);
    expect(previews.size).toBe(paths.length + 1);
  });
}

test("home and sectors use their own landmarks and link previews", async ({ page, request }) => {
  await page.goto("/");
  const hero = page.locator(".hh-ventana img");
  expect(await checkImage(hero)).toContain("ventana-al-mundo");
  await expect(hero).toHaveAttribute("alt", "");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect(hero).toHaveCSS("filter", /blur\(5px\)/);
  await expect(page.locator(".hh-ambience")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(".hh h1")).toHaveCSS("filter", "none");
  const preview = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
  expect(preview).toContain("ventana-al-mundo");
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", preview);
  expect((await request.get(new URL(preview).pathname)).status()).toBe(200);
  await expect(page.locator(".hh-tools [data-marquee]")).toBeVisible();
  await expect(page.locator(".hh-clients [data-marquee]")).toBeVisible();
  await expect(page.locator(".hh-location")).toContainText("Ventana al Mundo, Barranquilla · Recreación con IA");
  await expect(page.locator(".hh")).not.toContainText("Ejemplo ilustrativo");
  await expect(page.locator(".hh")).not.toContainText("app.binah.co/ventas");

  await page.goto("/sectores");
  await expect(page.locator(".ph-location")).toContainText("Plaza Botero, Medellín");
  await expect(page.locator(".ph-photo")).toHaveAttribute("src", /plaza-botero/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /plaza-botero/);
});

test("home and module cards fit phones, tablets and desktop", async ({ page }) => {
  for (const width of [320, 768, 1080, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    for (const [route, root, count] of [
      ["/", "#modulos", 5],
      ["/modulos", ".catalog", BINAH_MODULES.length],
    ] as const) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/") {
        const overflow = await page.locator(".hh-panel, .hh-inner, .hh-copy, .hh h1, .hh-location, .hh-clients").evaluateAll((nodes) =>
          nodes.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.className),
        );
        expect(overflow, `Home hero at ${width}px`).toEqual([]);
      }
      const photos = page.locator(root + " .catalog-photo");
      await expect(photos).toHaveCount(count);
      if (route === "/" && width === 320) {
        for (const photo of await photos.all()) await checkImage(photo);
      }
      const elements = page.locator(root + ", " + root + " a, " + root + " h3, " + root + " h2");
      await expect
        .poll(
          () =>
            elements.evaluateAll((nodes) =>
              nodes.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.className),
            ),
          { message: `${route} at ${width}px` },
        )
        .toEqual([]);
    }
  }
});

test("module titles and locations fit narrow phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const { href } of BINAH_MODULES) {
    await page.goto(href);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page
      .locator(".ph-trail, .ph-crumb, .ph-location, .ph-copy, .ph-copy h1")
      .evaluateAll((nodes) => nodes.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.className));
    expect(overflow, href).toEqual([]);
  }
});
