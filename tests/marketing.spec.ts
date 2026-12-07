import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const expectedAppOrigin = process.env.EXPECTED_APP_ORIGIN ?? "https://app.apnatask.pk";
const appIsLive = process.env.EXPECT_APP_LIVE === "true";

async function expectNoSeriousAccessibilityViolations(page: Page) {
  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
}

test("English journey is crawlable, operable, and correctly linked", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("ApnaTask | Kaam ka sahi match");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Get quotes for home services");
  await expect(page.getByRole("link", { name: "Post a task", exact: true })).toHaveAttribute("href", appIsLive ? `${expectedAppOrigin}/?intent=post` : "/coming-soon?intent=customer");
  await expect(page.getByRole("link", { name: "Apply as a provider", exact: true })).toHaveAttribute("href", appIsLive ? `${expectedAppOrigin}/?intent=provider` : "/coming-soon?intent=provider");
  const acTarget = appIsLive ? `${expectedAppOrigin}/?intent=post&service=ac-repair` : "/coming-soon?intent=customer";
  await expect(page.getByRole("list", { name: "Start with a service" }).getByRole("link", { name: "AC repair" })).toHaveAttribute("href", acTarget);
  await expect(page.locator("#services").getByRole("link", { name: /AC repair/ })).toHaveAttribute("href", acTarget);
  await expect(page.getByRole("list", { name: "Example quotes" }).getByRole("listitem")).toHaveCount(2);
  await expect(page.locator("html")).toHaveAttribute("lang", "en-PK");
  expect(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth)).toBe(true);

  await expectNoSeriousAccessibilityViolations(page);
});

test("language switch reaches a complete Roman Urdu document", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Roman Urdu" }).first().click();
  await expect(page).toHaveURL(/\/roman-urdu$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ur-Latn-PK");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ghar ke kaam ke liye offers lein");
  expect(await page.locator("body").innerText()).not.toMatch(/[\u0600-\u06ff]/u);
  expect(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth)).toBe(true);
  await expectNoSeriousAccessibilityViolations(page);
});

test("draft information pages are explicit, non-indexed, and accessible", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.getByText("Status:", { exact: true })).toBeVisible();
  await expectNoSeriousAccessibilityViolations(page);
});

test("pre-launch app handoff is truthful, localized, and non-indexed", async ({ page }) => {
  test.skip(appIsLive, "Only applies before the app origin is live");
  await page.goto("/coming-soon?intent=customer");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("entering beta");
  await page.getByRole("link", { name: "Roman Urdu" }).click();
  await expect(page).toHaveURL(/\/roman-urdu\/coming-soon$/);
  expect(await page.locator("body").innerText()).not.toMatch(/[\u0600-\u06ff]/u);
  await expectNoSeriousAccessibilityViolations(page);
});

test("FAQ disclosure works with a native keyboard-operable control", async ({ page }) => {
  await page.goto("/");
  const question = page.locator("summary").filter({ hasText: "Can every provider see my exact address?" });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(question.locator("xpath=..")).toHaveAttribute("open", "");
  await expect(page.getByText("Providers see only an approximate area before selection.", { exact: false })).toBeVisible();
});

test("redesigned marketplace sections preserve meaning, hierarchy, and honest sample data", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("#how-it-works ol.steps-grid > li")).toHaveCount(3);
  await expect(page.locator("#services .category-card")).toHaveCount(7);
  await expect(page.locator("#services .category-glyph svg")).toHaveCount(7);
  await expect(page.locator("#for-providers figcaption")).toContainText("sample task, not live activity");
  await expect(page.locator("#matching ol.matching-stages > li")).toHaveCount(3);
  await expect(page.locator("#matching ul.matching-factor-list > li")).toHaveCount(6);
  await expect(page.locator("#trust ul.trust-grid > li")).toHaveCount(4);
});

test("highlighted sections remain within a 320px viewport in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });

  for (const route of ["/", "/roman-urdu"]) {
    await page.goto(route);
    const layout = await page.evaluate(() => {
      const selectors = ["#how-it-works", "#services", "#for-providers", "#matching", "#trust"];
      return {
        documentFits: document.documentElement.scrollWidth === document.documentElement.clientWidth,
        sectionsFit: selectors.every((selector) => {
          const section = document.querySelector<HTMLElement>(selector);
          return Boolean(section && section.scrollWidth <= section.clientWidth);
        }),
        categoriesFit: [...document.querySelectorAll<HTMLElement>(".category-card")]
          .every((card) => card.scrollWidth <= card.clientWidth && card.scrollHeight <= card.clientHeight),
      };
    });

    expect(layout).toEqual({ documentFits: true, sectionsFit: true, categoriesFit: true });
  }
});

test("key compact links retain 44px touch targets on mobile", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-only target-size assertion");
  await page.goto("/");
  for (const locator of [page.getByRole("link", { name: "ApnaTask home" }).first(), page.getByRole("link", { name: "Roman Urdu" }).first()]) {
    const box = await locator.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
});

test("unknown routes use the branded 404", async ({ page }) => {
  const response = await page.goto("/not-a-real-apnatask-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page is not here.");
  await expectNoSeriousAccessibilityViolations(page);
});

test("Roman Urdu unknown routes retain language and a localized recovery action", async ({ page }) => {
  const response = await page.goto("/roman-urdu/not-a-real-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "ur-Latn-PK");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Yeh page nahi mila.");
  await expect(page.getByRole("link", { name: "ApnaTask par wapas" })).toHaveAttribute("href", "/roman-urdu");
});
