import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/remote-development",
  "/growth-engine",
  "/microsoft-practice",
  "/python-development-services",
  "/about-marici",
  "/the-helios-group",
  "/devops-assessment",
  "/connect-with-us",
  "/customer-stories",
  "/privacy-policy",
  "/cookie-policy",
  "/terms",
  "/thank-you-for-your-interest",
];
test("all sitemap pages load without broken assets or horizontal overflow", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  const sitemap = await request.get("/sitemap.xml");
  const paths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
  const failures: string[] = [];
  page.on("pageerror", (e) => failures.push(e.message));
  for (const path of paths) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map(async (img) => {
          img.loading = "eager";
          await img.decode();
        }),
      );
    });
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 950 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
    }
    const broken = await page
      .locator("img")
      .evaluateAll((images) =>
        (images as HTMLImageElement[])
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src),
      );
    expect(broken, path).toEqual([]);
  }
  expect(failures).toEqual([]);
});
test("desktop and mobile navigation support keyboard and route changes", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "What we do", exact: true });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Customer stories" })
    .click();
  await expect(page).toHaveURL(/customer-stories/);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toHaveAttribute("aria-expanded", "false");
});
test("engagement model tabs and FAQs remain keyboard usable", async ({
  page,
}) => {
  await page.goto("/remote-development");
  const first = page.getByRole("tab", { name: "Fully distributed" });
  await first.click();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Hybrid", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("tabpanel", { name: "Hybrid", exact: true }),
  ).toBeVisible();
  const summary = page.locator("summary").first();
  await summary.click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
});
test("story search filters, empty state and detail links work", async ({
  page,
}) => {
  await page.goto("/customer-stories");
  await page.getByRole("searchbox").fill("Magento");
  await expect(page.locator(".story-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("zzznomatch");
  await expect(
    page.getByRole("heading", { name: "No stories match those filters." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".story-card")).toHaveCount(7);
  await page.getByLabel("Industry").selectOption("Manufacturing");
  await expect(page.locator(".story-card")).toHaveCount(1);
  await page.locator(".story-card h3 a").click();
  await expect(page).toHaveURL(/iot-based-predictive-analytics-solution/);
});
test("assessment gives an honest result, supports previous answers and resets", async ({
  page,
}) => {
  await page.goto("/devops-assessment");
  await expect(
    page.getByRole("button", { name: "Next question" }),
  ).toBeDisabled();
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Next question" }).click();
  await expect(
    page.getByRole("group", { name: "How do you find a production problem?" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(
    page.getByRole("group", { name: "How does code reach production?" }),
  ).toBeFocused();
  await expect(page.getByRole("radio").first()).toBeChecked();
  for (let i = 0; i < 5; i++) {
    await page.getByRole("radio").first().check();
    await page
      .getByRole("button", {
        name: i === 4 ? "See your starting point" : "Next question",
      })
      .click();
  }
  await expect(
    page.getByRole("heading", { name: "Build a dependable foundation." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Start again" }).click();
  await expect(page.getByText("Question 1 of 5")).toBeVisible();
  await expect(
    page.getByRole("group", { name: "How does code reach production?" }),
  ).toBeFocused();
  await expect(page.getByRole("radio").first()).not.toBeChecked();
});
test("inquiry preserves intent and prepares an unsent email draft", async ({
  page,
}) => {
  await page.goto("/connect-with-us?intent=rfp");
  await expect(page.getByLabel("Approximate budget")).toBeVisible();
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByRole("textbox", { name: /^Email/ }).fill("test@example.com");
  await page
    .getByLabel("What are you working on?")
    .fill(
      "We are exploring a remote engineering team for an existing application.",
    );
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await page.getByRole("button", { name: "Prepare email inquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Your email is ready to review." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open email draft" }),
  ).toHaveAttribute("href", /^mailto:info@marici\.io\?/);
  await expect(
    page.getByText("Your inquiry has not been sent.", { exact: false }),
  ).toBeVisible();
});
test("legacy inquiry routes redirect once and preview stays noindex", async ({
  request,
}) => {
  for (const path of [
    "/general-inquiry",
    "/request-for-services",
    "/request-for-proposal",
    "/talk-to-experts",
    "/customer-stories-get-in-touch",
    "/start-up",
    "/product-platforms",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe("/connect-with-us");
  }
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  const response = await request.get("/");
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
  const unavailable = await request.post("/api/inquiries", {
    form: {
      name: "Test",
      email: "test@example.com",
      message: "Test inquiry that is deliberately not sent.",
      consent: "on",
    },
  });
  expect(unavailable.status()).toBe(503);
  expect((await request.get("/page-that-does-not-exist")).status()).toBe(404);
});
for (const route of routes.filter(
  (path) => path !== "/thank-you-for-your-interest",
)) {
  test(`WCAG A/AA automated checks ${route}`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });
}
