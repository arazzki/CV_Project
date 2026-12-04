# UI Refresh Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membuat portfolio terbaca jelas, CTA berfungsi, dan proyek tampil lebih dulu, dengan dua komponen dari 21st.dev.

**Architecture:** Tetap satu halaman App Router. Efek peredup diganti primitif kecil bersama (`Reveal`, data konten, ikon sosial); komponen 21st dipasang ke `src/components/ui/` dan dibungkus section yang sudah ada. Tiap task dibuktikan dengan test Playwright.

**Tech Stack:** Next.js 16.3.6, React 19.2.8, Tailwind CSS 4, framer-motion 13, lucide-react, `@playwright/test` (baru).

**Spec:** `docs/superpowers/specs/2026-12-04-ui-audit.md` (nomor `#n` di bawah merujuk ke tabel temuan)

## Global Constraints

- Baca panduan terkait di `node_modules/next/dist/docs/` sebelum menulis kode (`AGENTS.md`). `next/image`: `priority` deprecated, jangan dipakai.
- Token: `--bg #0c0c0c`, `--accent #34d399`, `--text #e8e8e8`, `--text-muted #a1a1aa`. Tanpa hex baru di komponen.
- Teks ≥12px; kontras teks ≥4.5:1; kontrol interaktif tinggi ≥40px (tombol menu mobile 44×44).
- Ikon hanya SVG (lucide-react atau `SocialIcons`); tanpa emoji.
- Animasi masuk: 0.5s, delay maks 0.3s, `once: true`.
- Komponen 21st hanya yang berlisensi MIT. API key dibaca dari env `API_KEY_21ST`, diisi oleh pemilik, tidak pernah ditulis ke file.
- Konten (teks pengalaman, proyek, sertifikat) tidak dikarang. Data yang belum ada = elemennya tidak ditampilkan.
- `src/components/Experience.tsx` punya perubahan belum di-commit milik pemilik; commit dulu, jangan di-revert.
- Kerja di branch `ui-refresh`, bukan `main`.

## Dibutuhkan dari pemilik

| Item | Dipakai di | Kalau tidak ada |
|---|---|---|
| `public/resume.pdf` | Task 1 | Tombol Download CV disembunyikan |
| Ejaan brand: "Azzki" atau "Azzaki" | Task 4 | Biarkan seperti sekarang |
| `API_KEY_21ST` (dari https://21st.dev/mcp) | Task 5, 6 | Tulis komponen setara secara manual |
| Screenshot proyek `public/projects/<slug>.png` | Task 5 | Fallback ikon |
| URL kredensial sertifikat | Task 7 | Tanpa badge "Verified" |

## Review Focus

1. Perangkat sentuh tanpa hover: semua konten terang dan semua link bisa dipakai (test di Task 2).
2. `prefers-reduced-motion: reduce`: konten langsung terlihat, tidak ada teks mengetik atau marquee bergerak (Task 3).
3. Lebar 320px: tidak ada scroll horizontal, termasuk email panjang di Contact (Task 8).
4. Proyek tanpa screenshot atau tanpa `githubUrl`: tidak ada gambar rusak atau link kosong (Task 5).
5. Navigasi keyboard: skip link berfungsi, menu mobile bisa ditutup dengan Escape dan fokus kembali ke tombolnya (Task 4).

---

### Task 1: Harness test + perbaikan CTA (#1)

**Files:** Create `playwright.config.ts`, `e2e/site.spec.ts`, `public/resume.pdf` (dari pemilik); Modify `package.json`, `src/components/Hero.tsx`, `.gitignore`

**Interfaces:** Produces: `npm run test:e2e`; semua task berikut menambah test ke `e2e/site.spec.ts`.

- [ ] **Step 1:** `git switch -c ui-refresh`, lalu commit perubahan `Experience.tsx` yang ada: `chore: normalize dashes in experience copy`.
- [ ] **Step 2:** `npm i -D @playwright/test`. Config: `testDir: "e2e"`, `use: { baseURL: "http://localhost:3000", channel: "chrome" }`, `webServer: { command: "npm run dev", url: "http://localhost:3000", reuseExistingServer: true }`. Script `"test:e2e": "playwright test"`. Ignore `/test-results/`, `/playwright-report/`.
- [ ] **Step 3: Test gagal**

```ts
test("semua link unduhan CV bisa diambil", async ({ page, request }) => {
  await page.goto("/");
  for (const a of await page.locator('a[href$=".pdf"]').all())
    expect((await request.get((await a.getAttribute("href"))!)).status()).toBe(200);
});
```

- [ ] **Step 4:** `npm run test:e2e` → FAIL (404).
- [ ] **Step 5:** Tambah PDF dan atribut `download` pada link. Tanpa PDF: hapus tombol, jadikan "View Work" CTA utama.
- [ ] **Step 6:** Test PASS. Commit `fix: repair CV download and add e2e harness`.

### Task 2: Keterbacaan — hapus peredup, naikkan kontras (#2, #3, #14)

**Files:** Delete `src/components/ChromaWrapper.tsx`, `ChromaGrid.tsx`, `SplashCursor.tsx`, `LogoWall.tsx`; Modify `globals.css`, `Skills.tsx`, `Experience.tsx`, `Certifications.tsx`, `Projects.tsx`, `Hero.tsx`, `package.json` (hapus `gsap`)

- [ ] **Step 1: Test gagal** (jalankan dengan `test.use({ hasTouch: true, viewport: { width: 375, height: 812 } })`)

```ts
test("tidak ada filter peredup dan emoji", async ({ page }) => {
  await page.goto("/");
  const dimmed = await page.$$eval("*", els => els.filter(e => getComputedStyle(e).backdropFilter.includes("grayscale")).length);
  expect(dimmed).toBe(0);
  expect(await page.locator("main").innerText()).not.toMatch(/\p{Extended_Pictographic}/u);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--text-muted").trim())).toBe("#a1a1aa");
});
```

Catatan: `©` termasuk Extended_Pictographic; cek `section` saja bila footer memicu gagal.

- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Lepas semua `ChromaWrapper`, hapus empat file dan `gsap`, ganti token, ganti emoji: Languages `Code2`, Frameworks `Layers`, DevOps `Wrench`, Exploring `Compass`, Professional `Briefcase`, Organizations `Users`, Cybersecurity `ShieldCheck`, AI `Sparkles`, Network `Network`, kartu hero `Lock`. Naikkan semua `text-[10px]` ke `text-xs`.
- [ ] **Step 4:** Test PASS; `npm run build` sukses. Commit `fix: remove dimming overlay and improve contrast`.

### Task 3: Sistem animasi + reduced motion (#4, #5, #9)

**Files:** Create `src/components/Reveal.tsx`, `src/components/MotionProvider.tsx`; Modify `layout.tsx`, `globals.css`, semua section, `Hero.tsx`

**Interfaces:** Produces: `Reveal({ children, delay?: number, className?: string })` — delay di-clamp ke 0.3; `MotionProvider({ children })` = `MotionConfig reducedMotion="user"`.

- [ ] **Step 1: Test gagal**

```ts
test("reduced motion: konten diam dan terbaca", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("hero-role")).toHaveText("Full-stack Developer");
  await page.waitForTimeout(3000);
  await expect(page.getByTestId("hero-role")).toHaveText("Full-stack Developer");
  expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length)).toBe(0);
});
```

- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Ganti semua blok `motion.div whileInView` dengan `Reveal`. Typewriter jadi `<p data-testid="hero-role">` (teks `aria-hidden` + `sr-only` berisi ketiga peran); statis bila `useReducedMotion()`. Media query reduce di `globals.css` mematikan `animation`, `transition`, `scroll-behavior`. `ShinyText` dimatikan lewat hook yang sama (`LogoLoop` sudah menangani reduce sendiri). Hapus tilt 3D dan blob pengikut mouse.
- [ ] **Step 4:** PASS. Commit `refactor: unify reveal motion and respect reduced motion`.

### Task 4: Navbar, urutan halaman, hero (#6, #7, #10, #13, #17–#19)

**Files:** Modify `Navbar.tsx`, `page.tsx`, `Hero.tsx`, `Contact.tsx`, `layout.tsx`, `globals.css`; Create `src/components/SocialIcons.tsx`

**Interfaces:** Produces: `GithubIcon`, `LinkedinIcon`, `InstagramIcon` dengan props `{ size?: number }`, `aria-hidden`.

- [ ] **Step 1: Test gagal**

```ts
test("urutan section dan navigasi", async ({ page }) => {
  await page.goto("/");
  expect(await page.$$eval("section[id]", s => s.map(e => e.id))).toEqual(["projects","experience","skills","certifications","contact"]);
  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("experience")!.scrollIntoView());
  await expect(page.locator('nav a[aria-current="true"]')).toHaveText("Experience");
});
test("menu mobile bisa dipakai keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Lewati ke konten" })).toBeFocused();
  const btn = page.getByRole("button", { name: "Buka menu" });
  const box = (await btn.boundingBox())!;
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  await btn.click();
  await page.keyboard.press("Escape");
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
});
```

- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Link nav: Projects, Experience, Skills, Certifications, Contact; active state via `IntersectionObserver`. Skip link ke `#content`. `scroll-margin-top: 4rem` pada `section[id]`. Hero: `min-h-dvh` dengan `pt-24`, foto pakai `next/image`, di mobile jadi avatar 112px di atas nama, overlay nama di foto dihapus. Satu `LogoLoop` di bawah hero berisi nama dari data skills. `lang="id"`. Ejaan brand sesuai jawaban pemilik.
- [ ] **Step 4:** PASS. Commit `feat: reorder sections and improve navigation and hero`.

### Task 5: Projects dengan Spotlight dari 21st (#8, #11, #12)

**Files:** Create `components.json`, `src/lib/utils.ts`, `src/components/ui/spotlight.tsx` (hasil install), `src/components/ProjectCard.tsx`, `src/data/projects.ts`; Modify `Projects.tsx`

**Interfaces:** Produces: `cn(...inputs: ClassValue[]): string`; `type Project = { slug: string; title: string; category: string; description: string; tags: string[]; icon: LucideIcon; githubUrl?: string; image?: string; featured?: boolean }`; `ProjectCard({ project: Project })`.

- [ ] **Step 1: Test gagal**

```ts
test("kartu proyek", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByTestId("project-card");
  await expect(cards).toHaveCount(4);
  await expect(page.locator("#projects button")).toHaveCount(0);
  for (const c of await cards.all()) await expect(c.getByRole("link")).toHaveAttribute("href", /^https:\/\/github\.com\//);
  await page.locator("#projects").scrollIntoViewIfNeeded();
  expect(await page.$$eval("#projects img", i => i.filter(x => (x as HTMLImageElement).complete && !(x as HTMLImageElement).naturalWidth).length)).toBe(0);
});
```

- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Tulis `components.json` manual (alias `@/components`, `@/lib/utils`; jangan `shadcn init`, bisa menimpa `globals.css`). Dengan key sudah di env: `npx shadcn@latest add "https://21st.dev/r/ibelick/spotlight?api_key=$env:API_KEY_21ST"`. Periksa diff sebelum lanjut; warnai dengan token accent.
- [ ] **Step 4:** Pindahkan data ke `src/data/projects.ts`, buang SalesTrack. Nemesis IDE `featured` (lebar penuh), tiga lainnya grid 3 kolom. Seluruh kartu satu link (stretched link, `aria-label` "Lihat <title> di GitHub"), deskripsi tanpa clamp, tanpa filter. `image` diisi hanya bila file ada.
- [ ] **Step 5:** PASS; `npm run build`. Commit `feat: redesign projects with spotlight cards`.

### Task 6: Experience dengan Timeline dari 21st (#16)

**Files:** Create `src/components/ui/timeline-01.tsx` (hasil install; ikuti path dari registry); Modify `Experience.tsx`

- [ ] **Step 1: Test gagal:** `#experience li` berjumlah 6, dan pada viewport 1440 tinggi `#experience` < 900px.
- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** `npx shadcn@latest add "https://21st.dev/r/shadcnui-blocks/timeline-01?api_key=$env:API_KEY_21ST"`. Dua kolom di `lg` (Professional | Organizations), data tetap sama persis, daftar sebagai `ol/li`.
- [ ] **Step 4:** PASS. Commit `feat: compact two-column experience timeline`.

### Task 7: Skills, Certifications, Contact (#14, #15)

**Files:** Modify `Skills.tsx`, `Certifications.tsx`, `Contact.tsx`

- [ ] **Step 1: Test gagal:** setiap teks "Verified" di `#certifications` berada di dalam `a[href^="http"]`; tombol bernama "Salin email" mengubah status `role="status"` menjadi "Email disalin" (beri izin `clipboard-write`); link `mailto:` tidak punya `target`.
- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Skills: bento `md:grid-cols-3` yang ada dipertahankan, padding diseragamkan, chip tanpa hover palsu (bukan kontrol). Bento themeocean opsional di hari lain (kuota gratis 2 install/hari habis oleh Task 5–6). Certifications: field `url?: string`, badge hanya bila ada. Contact: email jadi kartu utama selebar grid + tombol salin; bila clipboard gagal, status berisi alamat email.
- [ ] **Step 4:** PASS. Commit `feat: refine skills certifications and contact`.

### Task 8: Metadata share + verifikasi akhir (#20)

**Files:** Create `src/app/opengraph-image.tsx`; Modify `layout.tsx`, `README.md`

- [ ] **Step 1: Test gagal**

```ts
test("share preview dan layar sempit", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
```

- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Ikuti `01-app/03-api-reference/03-file-conventions/01-metadata/opengraph-image.md`; 1200×630, token warna yang sama. Isi `metadataBase` dengan domain produksi (tanya pemilik) dan `openGraph`. Hapus ChromaGrid/Star Border yang sudah tidak ada dari README.
- [ ] **Step 4:** `npm run test:e2e`, `npm run lint`, `npm run build` semua lolos. Cek visual di 375, 768, 1440. Commit `feat: add social preview and update docs`.
