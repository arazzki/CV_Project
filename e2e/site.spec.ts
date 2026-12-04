import { test, expect } from "@playwright/test";

test("semua link unduhan CV bisa diambil", async ({ page, request }) => {
  await page.goto("/");
  for (const a of await page.locator('a[href$=".pdf"]').all())
    expect((await request.get((await a.getAttribute("href"))!)).status()).toBe(200);
});
