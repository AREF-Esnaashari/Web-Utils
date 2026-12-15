import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { LOCALES } from "../../lib/i18n";

const LOCALE_PREFIX_RE = new RegExp(
    `^\\/(${LOCALES.map((l) => l.id).filter((id) => id !== "en").join("|")})(\\/|$)`,
);

// Every URL we ask search engines to index must load, have a heading, and
// not throw — read straight from the built sitemap so new pages are covered
// automatically.
const sitemap = readFileSync(join(process.cwd(), "out", "sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((path) => !LOCALE_PREFIX_RE.test(path));

test("sitemap lists pages", () => {
    expect(paths.length).toBeGreaterThan(10);
});

for (const path of paths) {
    test(`loads ${path}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.route(
            /https?:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/,
            (route) => route.abort(),
        );

        const response = await page.goto(path, { waitUntil: "domcontentloaded" });
        expect(response?.status()).toBe(200);
        await expect(page.locator("h1").first()).toBeAttached();
        await page.waitForTimeout(150);

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, "page scrolls horizontally").toBeLessThanOrEqual(1);
        expect(errors).toEqual([]);
    });
}

test("unknown routes return the 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
});
