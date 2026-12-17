import { expect, test } from "@playwright/test";

test("generates rules and prevents output for invalid paths", async ({ page }) => {
    await page.goto("/robots-txt-generator");
    const output = page.getByLabel("robots.txt", { exact: true });
    await expect(output).toHaveValue("User-agent: *\nDisallow:\n");

    await page.getByLabel("Disallow paths (one per line)").fill("/private");
    await page.getByLabel("Sitemap URL (optional)").fill("https://example.com/sitemap.xml");
    await expect(output).toHaveValue("User-agent: *\nDisallow: /private\n\nSitemap: https://example.com/sitemap.xml\n");

    await page.getByLabel("Disallow paths (one per line)").fill("private");
    // Next.js renders its own empty role="alert" route announcer, so match the tool's alert by text.
    await expect(page.getByRole("alert").filter({ hasText: "paths must start with /" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Download robots.txt" })).toBeDisabled();
});
