import { expect, test } from "@playwright/test";

test.describe("graphql formatter", () => {
    test("formats, switches indent and minify mode, reports syntax errors, and downloads .graphql", async ({
        page,
    }) => {
        await page.goto("/graphql-formatter");
        await expect(page.getByRole("heading", { name: "Graphql Formatter" })).toBeVisible();

        const output = page.getByLabel("Formatted GraphQL output", { exact: true });
        await expect(output).toContainText("query GetUserOrders");
        await expect(output).toContainText("\n");

        await page.getByRole("button", { name: "Schema (SDL) sample", exact: true }).click();
        await expect(output).toContainText("scalar DateTime");
        await expect(output).toContainText("type User implements Node");

        await page.getByLabel("Mode", { exact: true }).click();
        await page.getByRole("option", { name: /Minify/i }).click();
        await expect(output).toContainText("type Query{user(id:ID!):User}");

        await page.getByLabel("Mode", { exact: true }).click();
        await page.getByRole("option", { name: /Format/i }).click();
        await expect(output).toContainText("type Query {");

        const input = page.getByLabel("GraphQL input", { exact: true });
        await input.fill("query Broken {\n  user(id: )\n}");
        await expect(page.locator('p[role="alert"]')).toContainText(/line 2/i);

        await page.getByRole("button", { name: "Clear", exact: true }).click();
        await page.getByRole("button", { name: "Format GraphQL", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toContainText("Paste a GraphQL");

        await page.getByRole("button", { name: "Query sample", exact: true }).click();
        await expect(output).toContainText("query GetUserOrders");

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download .graphql", exact: true }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe("formatted.graphql");
    });
});
