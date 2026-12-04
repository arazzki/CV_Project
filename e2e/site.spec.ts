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

test("urutan section dan navigasi", async ({ page }) => {
  await page.goto("/");
  expect(await page.$$eval("section[id]", (s) => s.map((e) => e.id))).toEqual(["projects", "experience", "skills", "certifications", "contact"]);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.getElementById("experience")!.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator('nav a[aria-current="true"]')).toHaveText("Experience");
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await expect(page.locator('nav a[aria-current="true"]')).toHaveText("Contact");
});

test("menu mobile bisa dipakai keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Lewati ke konten" })).toBeFocused();
  const btn = page.getByRole("button", { name: /(Buka|Tutup) menu/ });
  const box = (await btn.boundingBox())!;
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
});

test("sertifikat punya link verifikasi", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByTestId("cert-card");
  await expect(cards).toHaveCount(3);
  for (const c of await cards.all()) {
    await expect(c.getByText("Verified")).toBeVisible();
    await expect(c.locator("a")).toHaveAttribute("href", /^https:\/\/coursera\.org\/verify\//);
  }
});

test("email bisa disalin", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Salin email" }).click();
  await expect(page.locator('#contact [role="status"]')).toHaveText("Email disalin");
  await expect(page.locator('a[href^="mailto:"][target]')).toHaveCount(0);
});

test("gagal menyalin menampilkan alamat email", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("denied"));
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Salin email" }).click();
  await expect(page.locator('#contact [role="status"]')).toContainText("@gmail.com");
});

test("share preview dan layar sempit", async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  const og = page.locator('meta[property="og:image"]');
  await expect(og).toHaveCount(1);
  const url = new URL((await og.getAttribute("content"))!);
  expect((await request.get(url.pathname + url.search)).headers()["content-type"]).toBe("image/png");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const overflowing = await page.$$eval("#contact *, nav *, #projects *", (els) => els.filter((e) => e.getBoundingClientRect().right > 321 && e.getBoundingClientRect().width > 0).length);
  expect(overflowing).toBe(0);
});

test("kartu proyek", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByTestId("project-card");
  await expect(cards).toHaveCount(4);
  await expect(page.locator("#projects button")).toHaveCount(0);
  for (const c of await cards.all()) await expect(c.getByRole("link")).toHaveAttribute("href", /^https:\/\/github\.com\//);
  await page.locator("#projects").scrollIntoViewIfNeeded();
  expect(await page.$$eval("#projects img", (i) => i.filter((x) => (x as HTMLImageElement).complete && !(x as HTMLImageElement).naturalWidth).length)).toBe(0);
});

test("experience ringkas dua kolom", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("#experience ol > li")).toHaveCount(6);
  expect((await page.locator("#experience").boundingBox())!.height).toBeLessThan(900);
});

test("spotlight terlihat saat kartu di-hover", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const card = page.getByTestId("project-card").first();
  await card.scrollIntoViewIfNeeded();
  const glow = card.locator("> div.pointer-events-none").first();
  await card.hover();
  await expect(glow).toHaveCSS("opacity", "1");
  await expect(glow).toHaveCSS("background-image", /radial-gradient/);
});
