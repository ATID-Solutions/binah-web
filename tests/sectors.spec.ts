import { expect, test, type Locator } from "@playwright/test";
import { sectors } from "../src/data/sectors";

const origin = "https://binah.co";
const paths = sectors.map((sector) => sector.path);

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("the home, sector directory and sitemap expose the same six landing pages", async ({ page, request }) => {
  expect(new Set(paths)).toEqual(
    new Set([
      "/sectores/comercio-y-mayoristas",
      "/sectores/salud-y-belleza",
      "/sectores/inmobiliarias",
      "/sectores/servicios-y-soporte",
      "/sectores/restaurantes",
      "/sectores/educacion-y-membresias",
    ]),
  );
  await page.goto("/");
  for (const path of paths) {
    await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
  }

  await page.locator('.nav a[href="/sectores"]').click();
  await expect(page).toHaveURL("/sectores");
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/sectores");
  await expect(page.locator('main a[href^="/sectores/"]')).toHaveCount(paths.length);
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  const collection = schema.find((entry: Record<string, unknown>) => entry["@type"] === "CollectionPage");
  expect(collection.mainEntity.itemListElement.map((item: { url: string }) => item.url)).toEqual(
    paths.map((path) => origin + path),
  );
  for (const path of paths) {
    await expect(page.locator(`main a[href="${path}"]`)).toHaveCount(1);
  }

  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/sectores", ...paths]) {
    expect(xml.split(`<loc>${origin}${path}</loc>`)).toHaveLength(2);
  }
  expect((await request.get("/sectores/no-existe")).status()).toBe(404);
});

test("sector content, structured data and links work without JavaScript", async ({ browser, request }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("https://**/*", (route) => route.abort());
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const headings = new Set<string>();
  for (const sector of sectors) {
    const response = await page.goto(sector.path);
    expect(response?.status()).toBe(200);
    const url = origin + sector.path;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
    titles.add(await page.title());
    descriptions.add((await page.locator('meta[name="description"]').getAttribute("content")) ?? "");
    headings.add(await page.locator("h1").innerText());

    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    const app = schema.find((entry: Record<string, unknown>) => entry["@type"] === "SoftwareApplication");
    expect(app.url).toBe(url);
    expect(app.name.match(/Binah/g)).toHaveLength(1);
    const trail = schema.find((entry: Record<string, unknown>) => entry["@type"] === "BreadcrumbList");
    expect(trail.itemListElement.map((item: { item: string }) => item.item)).toEqual([
      origin + "/",
      origin + "/sectores",
      url,
    ]);
    const faq = schema.find((entry: Record<string, unknown>) => entry["@type"] === "FAQPage");
    const details = page.locator("main details");
    await expect(details).toHaveCount(faq.mainEntity.length);
    for (const [i, question] of faq.mainEntity.entries()) {
      await expect(details.nth(i).locator("summary")).toHaveText(question.name);
      await expect(details.nth(i).locator("p")).toHaveText(question.acceptedAnswer.text);
    }

    const demo = page.locator('main a[href^="https://wa.me/"]').first();
    expect(new URL((await demo.getAttribute("href"))!).searchParams.get("text")).toBe(sector.demoMessage);
    await expect(page.locator('main a[href="/precios"]').first()).toBeVisible();
    for (const slug of sector.solutions.slugs) {
      await expect(page.locator(`main a[href="/${slug}"]`)).toHaveCount(1);
      const solution = await request.get("/" + slug);
      expect(solution.status()).toBe(200);
      expect(await solution.text()).toContain(`href="${sector.path}"`);
    }
  }
  await page.close();
  for (const values of [titles, descriptions, headings]) {
    expect(values.size).toBe(sectors.length);
    expect(values.has("")).toBe(false);
  }
});

test("sector cards, hero backgrounds and link previews have distinct, working images", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const photos = new Set<string>();
  const previews = new Set<string>();
  async function checkImage(image: Locator) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("width", /^[1-9]\d*$/);
    await expect(image).toHaveAttribute("height", /^[1-9]\d*$/);
    await expect(image).toHaveAttribute("srcset", /\d+w,.*\d+w/);
    await expect(image).toHaveAttribute("sizes", /\S/);
    const src = await image.evaluate(async (img: HTMLImageElement) => {
      await img.decode();
      return img.src;
    });
    photos.add(src);
  }

  for (const path of ["/sectores", ...paths]) {
    await page.goto(path);
    const hero = page.locator(".ph-panel img");
    await checkImage(hero);
    await expect(hero).toHaveAttribute("alt", "");
    await expect(hero).toHaveAttribute("fetchpriority", "high");

    const preview = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
    expect(new URL(preview).origin).toBe(origin);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", preview);
    const response = await request.get(new URL(preview).pathname);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
    previews.add(preview);

    if (path === "/sectores") {
      for (const sector of sectors) {
        const card = page.locator(`main a[href="${sector.path}"] img`);
        await checkImage(card);
        await expect(card).toHaveAttribute("alt", sector.cardAlt);
      }
    }
  }
  expect(photos.size).toBe(2 * paths.length + 1);
  expect(previews.size).toBe(paths.length + 1);
});

test("sector pages fit narrow phones, tablets and desktop screens", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/sectores", ...paths]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const content = page.locator("main, main h1, main h2, main h3, main figure, main summary, .nav-inner");
      await expect
        .poll(
          () =>
            content.evaluateAll((nodes) =>
              nodes.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.tagName),
            ),
          { message: `${path} at ${width}px` },
        )
        .toEqual([]);
    }
  }
});

test("the mobile menu, sector links and FAQ work through client navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/soluciones");
  await page.locator("[data-menu-toggle]").click();
  await expect(page.locator(".nav-menu-actions .btn-primary")).toBeInViewport({ ratio: 1 });
  await page.locator('[data-menu-link][href="/sectores"]').click();
  await page.locator('main a[href="/sectores/inmobiliarias"]').click();
  await expect(page.locator("h1")).toContainText("CRM inmobiliario");
  const question = page.locator("details").nth(1);
  await question.locator("summary").click();
  await expect(question.locator("p")).toBeVisible();
  await page.locator('main nav a[href="/sectores"]').click();
  await expect(page).toHaveURL("/sectores");
});
