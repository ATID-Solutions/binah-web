import { expect, test, type Locator } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

async function expectPortrait(image: Locator, role: string) {
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("alt", "");
  await expect(image).toHaveAttribute("src", new RegExp(`/${role}(?:\\.[^/]+)?\\.webp$`));
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
}

test("each agent has its own portrait and Co-CEO keeps the same face in chat", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#agentes");
  const cards = page.locator("#agentes li");
  await expect(cards).toHaveCount(4);
  expect(await cards.evaluateAll((items) => items.every((item) => item.scrollWidth <= item.clientWidth))).toBe(true);
  for (const role of ["ventas", "soporte", "reservas"]) {
    const card = cards.filter({ hasText: `Agente de ${role}` });
    await expectPortrait(card.locator("img"), role);
  }
  await expectPortrait(cards.filter({ hasText: "Co-CEO" }).locator("img"), "coceo");
  await expectPortrait(page.locator(".coceo-a img"), "coceo");
});

test("CRM and the linked solutions show the corresponding agent on phones", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/modulo-crm");
  for (const role of ["ventas", "soporte", "reservas"]) {
    const link = page.getByRole("link", { name: `Agente de ${role}`, exact: true });
    const card = page.locator("article").filter({ has: link });
    await expectPortrait(card.locator("img"), role);
    const heading = card.locator(".mp-card-heading");
    expect(await heading.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    await link.click();
    await expectPortrait(page.locator(".marketing-detail-copy img"), role);
    await page.goBack();
  }
});

test("the CRM example keeps all three agent portraits after page load", async ({ page }) => {
  await page.goto("/agente-ia-ventas-whatsapp");
  for (const role of ["ventas", "soporte", "reservas"]) {
    const header = page.locator(".mock-window-header").filter({ hasText: `agente · ${role}` });
    await expectPortrait(header.locator("img"), role);
  }
});
