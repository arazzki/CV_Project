import { test, expect } from "@playwright/test";

test("semua link unduhan CV bisa diambil", async ({ page, request }) => {
  await page.goto("/");
  for (const a of await page.locator('a[href$=".pdf"]').all())
    expect((await request.get((await a.getAttribute("href"))!)).status()).toBe(200);
});

test.describe("perangkat sentuh", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

  test("tidak ada filter peredup dan emoji", async ({ page }) => {
    await page.goto("/");
    const dimmed = await page.$$eval("*", (els) => els.filter((e) => getComputedStyle(e).backdropFilter.includes("grayscale")).length);
    expect(dimmed).toBe(0);
    expect((await page.locator("section").allInnerTexts()).join("\n")).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--text-muted").trim())).toBe("#a1a1aa");
  });
});

test("reduced motion: konten diam dan terbaca", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("hero-role")).toHaveText("Full-stack Developer");
  await page.waitForTimeout(3000);
  await expect(page.getByTestId("hero-role")).toHaveText("Full-stack Developer");
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
  expect(errors).toEqual([]);
});
