import { expect, test } from "@playwright/test";

test.describe("faq page", () => {
    test("loads with all answers open and allows toggling individual items", async ({ page }) => {
        await page.goto("/faq");
        await expect(page.getByRole("heading", { name: "Frequently Asked Questions" })).toBeVisible();

        const firstTrigger = page.getByRole("button", { name: "Is Web Utils free to use?" });
        const secondTrigger = page.getByRole("button", { name: "Do you store my code or data?" });
        const lastTrigger = page.getByRole("button", { name: "Can I use Web Utils on my mobile device?" });

        await expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
        await expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
        await expect(lastTrigger).toHaveAttribute("aria-expanded", "true");

        await expect(page.getByText("Yes! Web Utils is completely free to use.")).toBeVisible();
        await expect(page.getByText("No. The vast majority of our tools process your data locally in your browser.")).toBeVisible();

        await firstTrigger.click();
        await expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
        await expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    });
});
