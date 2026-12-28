import { test, expect, ORIGIN } from "./fixtures";

const paths = ["/", "/about", "/business", "/contact", "/privacy"];

for (const path of paths) {
  test(`${path}: ページ・内部リンク・画像`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();

    const links = await page.locator("a[href]").evaluateAll((anchors) =>
      [...new Set(anchors.map((anchor) => (anchor as HTMLAnchorElement).href))],
    );
    const images = await page.locator("img").evaluateAll((elements) =>
      [...new Set(elements.map((image) => image.src))],
    );

    for (const src of images) {
      const url = new URL(src);
      expect(url.origin, `画像: ${src}`).toBe(ORIGIN);
      const image = await page.request.get(src, { maxRedirects: 0 });
      expect(image.status(), src).toBe(200);
      expect(image.headers()["content-type"], src).toMatch(/^image\//);
    }

    for (const href of links) {
      const url = new URL(href);
      if (url.origin !== ORIGIN) continue;
      const target = await page.goto(url.href);
      if (target) expect(target.status(), href).toBe(200);
      else {
        const response = await page.request.get(url.href, { maxRedirects: 0 });
        expect(response.status(), href).toBe(200);
      }
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        expect(await page.evaluate((id) => !!document.getElementById(id), id), href).toBe(true);
      }
    }
  });
}

test("存在しないURLは404", async ({ page }) => {
  const response = await page.goto("/__e2e_nonexistent_page__");
  expect(response?.status()).toBe(404);
});

test("/supporters は /about#supporters へ移動する", async ({ page }) => {
  await page.goto("/supporters");
  await expect(page).toHaveURL((url) => url.pathname === "/about" && url.hash === "#supporters");
  await expect(page.locator("#supporters")).toBeVisible();
});
