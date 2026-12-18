import { expect, test } from "@playwright/test";

test.describe("graphql formatter", () => {
    test("renders side-by-side input/output with line numbers, formats/minifies, validates errors, and downloads .graphql", async ({
        page,
    }) => {
        await page.goto("/graphql-formatter");
        await expect(page.getByRole("heading", { name: "Graphql Formatter" })).toBeAttached();
        await expect(page.getByText("Input", { exact: true })).toBeVisible();
        await expect(page.getByText("Output", { exact: true })).toBeVisible();

        const outputEditor = page.locator('[data-testid="graphql-output-editor"]');
        await expect(outputEditor.locator(".monaco-editor .view-lines")).toContainText("query", { timeout: 15_000 });
        await expect(outputEditor.locator(".monaco-editor .line-numbers").first()).toBeVisible();

        await page.getByRole("button", { name: "Schema (SDL) sample", exact: true }).click();
        await expect(outputEditor.locator(".monaco-editor .view-lines")).toContainText("DateTime", { timeout: 15_000 });

        await page.getByLabel("Mode", { exact: true }).click();
        await page.getByRole("option", { name: /Minify/i }).click();
        await expect(outputEditor.locator(".monaco-editor .view-lines")).toContainText(/type\s+Query\{user\(id:ID!\):User\}/);

        await page.getByLabel("Mode", { exact: true }).click();
        await page.getByRole("option", { name: /Format/i }).click();
        await expect(outputEditor.locator(".monaco-editor .view-lines")).toContainText(/type\s+Query\s+\{/);

        const fileInput = page.locator('input[type="file"]');
        await fileInput.setInputFiles({
            name: "broken.graphql",
            mimeType: "text/plain",
            buffer: Buffer.from("query Broken {\n  user(id: )\n}"),
        });
        await expect(page.locator('p[role="alert"]')).toContainText(/line 2/i);

        await page.getByRole("button", { name: "Clear", exact: true }).click();
        await page.getByRole("button", { name: "Format GraphQL", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toContainText("Paste a GraphQL");

        await page.getByRole("button", { name: "Query sample", exact: true }).click();
        await expect(outputEditor.locator(".monaco-editor .view-lines")).toContainText("GetUserOrders", { timeout: 15_000 });

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download .graphql", exact: true }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe("formatted.graphql");
    });
});
