import { expect, test } from "@playwright/test";

test("generates rules and prevents output for invalid paths", async ({ page }) => {
    await page.goto("/robots-txt-generator");
    await page.getByLabel("Disallow paths (one per line)").fill("/private");
    await page.getByLabel("Sitemap URL (optional)").fill("https://example.com/sitemap.xml");
    await expect(page.getByLabel("robots.txt", { exact: true })).toHaveValue("User-agent: *\nDisallow: /private\n\nSitemap: https://example.com/sitemap.xml\n");
    await page.getByLabel("Disallow paths (one per line)").fill("private");
    await expect(page.getByRole("alert")).toContainText("paths must start with /");
    await expect(page.getByRole("button", { name: "Download robots.txt" })).toBeDisabled();
});
