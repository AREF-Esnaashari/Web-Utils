import { expect, test } from "@playwright/test";

// Issue #30: the live clock replaced whatever was typed into the converter
// with the current time on every tick.
test.describe("epoch converter", () => {
    const timestampInput = (page: import("@playwright/test").Page) => page.getByPlaceholder("Enter timestamp or date...");

    // The converter is a controlled React input: filling it before hydration
    // loses the typed value when React mounts with empty state (the CI
    // failure this guards against). The live-epoch readout only changes
    // from its SSR placeholder on the post-mount effect, so waiting for a
    // numeric value proves hydration has finished.
    const waitForHydration = async (page: import("@playwright/test").Page) => {
        await expect(page.locator("span.font-mono.tabular-nums").first()).not.toHaveText("—");
    };

    test("starts with the live clock paused", async ({ page }) => {
        await page.goto("/time");
        await expect(page.getByRole("button", { name: "Resume live clock" })).toBeAttached();
    });

    test("keeps a typed timestamp", async ({ page }) => {
        await page.goto("/time");
        await waitForHydration(page);
        await timestampInput(page).fill("1700000000");
        await page.waitForTimeout(2500);
        await expect(timestampInput(page)).toHaveValue("1700000000");
    });

    test("typing pauses a running clock", async ({ page }) => {
        await page.goto("/time");
        await waitForHydration(page);
        await page.getByRole("button", { name: "Resume live clock" }).click();
        await expect(page.getByRole("button", { name: "Pause live clock" })).toBeAttached();

        await timestampInput(page).fill("1700000000");
        await page.waitForTimeout(2500);

        await expect(timestampInput(page)).toHaveValue("1700000000");
        await expect(page.getByRole("button", { name: "Resume live clock" })).toBeAttached();
    });
});
