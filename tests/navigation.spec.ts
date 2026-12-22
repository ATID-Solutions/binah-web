import { expect, test, type Locator } from "@playwright/test";

async function checkSignIn(link: Locator) {
  await expect(link).toBeInViewport({ ratio: 1 });
  await expect(link).toHaveAttribute("href", "https://app.binah.co");
  await expect(link).toHaveCSS("background-color", "rgb(77, 55, 246)");
  await expect(link).toHaveCSS("color", "rgb(255, 255, 255)");
}

test("sign in keeps the brand color on the hero, floating nav and mobile menu", async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const nav = page.locator(".nav");
  const login = nav.getByRole("link", { name: "Iniciar sesión" });
  await checkSignIn(login);
  await page.locator(".hh-clients").evaluate((el) => el.scrollIntoView());
  await expect(nav).toHaveAttribute("data-tone", "light");
  await checkSignIn(login);

  await page.setViewportSize({ width: 320, height: 568 });
  await page.getByRole("button", { name: "Abrir navegación" }).click();
  await checkSignIn(page.locator(".nav-menu").getByRole("link", { name: "Iniciar sesión" }));

  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/en/privacy");
  await checkSignIn(nav.getByRole("link", { name: "Sign in" }));
});
