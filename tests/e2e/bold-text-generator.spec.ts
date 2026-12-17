import { expect, test } from "@playwright/test";

test("converts text and switches bold styles", async ({ page }) => {
    await page.goto("/bold-text-generator");
    await page.getByLabel("Text", { exact: true }).fill("Az 09!");
    await expect(page.getByLabel("Bold text", { exact: true })).toHaveValue("𝐀𝐳 𝟎𝟗!");
    await page.getByLabel("Style", { exact: true }).selectOption("sans");
    await expect(page.getByLabel("Bold text", { exact: true })).toHaveValue("𝗔𝘇 𝟬𝟵!");
    await page.getByRole("button", { name: "Clear" }).click();
    await expect(page.getByRole("button", { name: "Copy" })).toBeDisabled();
});
