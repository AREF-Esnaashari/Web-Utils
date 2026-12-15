import { expect, test } from "@playwright/test";

test.describe("navbar and sidebar toggle", () => {
    test("shows only the sidebar close button when the sidebar is open on desktop", async ({ page, isMobile }) => {
        test.skip(isMobile, "Desktop sidebar stays open by default");
        await page.goto("/");

        const header = page.locator("header");
        const closeButtons = page.getByRole("button", { name: "Close sidebar" });
        await expect(closeButtons).toHaveCount(1);
        await expect(header.getByRole("button", { name: "Close sidebar" })).toBeHidden();

        await closeButtons.first().click();

        const openButton = header.getByRole("button", { name: "Open sidebar" });
        await expect(openButton).toBeVisible();
        await openButton.click();

        await expect(page.getByRole("button", { name: "Close sidebar" })).toHaveCount(1);
        await expect(header.getByRole("button", { name: "Open sidebar" })).toBeHidden();
    });

    test("keeps the mobile menu trigger visible in the navbar", async ({ page, isMobile }) => {
        test.skip(!isMobile, "Mobile drawer trigger test");
        await page.goto("/");

        const headerTrigger = page.locator("header").getByRole("button", { name: "Open sidebar" });
        await expect(headerTrigger).toBeVisible();
    });
});
