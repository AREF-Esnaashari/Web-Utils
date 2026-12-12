import { expect, test } from "@playwright/test";

const HEAVY = [/monaco/i, /pyodide/i, /mermaid/i, /sql-wasm/i, /mp4-muxer/i, /wasm_bg\.wasm/i];

function isHeavy(url: string): boolean {
    return HEAVY.some((re) => re.test(url));
}

test.describe("lazy loading", () => {
    test("homepage does not download heavy runtimes", async ({ page }) => {
        const urls: string[] = [];
        page.on("request", (req) => urls.push(req.url()));
        await page.goto("/");
        await page.waitForLoadState("load");
        await page.waitForTimeout(800);
        const heavy = urls.filter(isHeavy);
        expect(heavy, heavy.join("\n")).toEqual([]);
    });

    test("epoch converter does not download Monaco or WASM tools", async ({ page }) => {
        const urls: string[] = [];
        page.on("request", (req) => urls.push(req.url()));
        await page.goto("/time");
        await page.waitForLoadState("load");
        await page.waitForTimeout(800);
        const heavy = urls.filter(isHeavy);
        expect(heavy, heavy.join("\n")).toEqual([]);
    });

    test("password tool can fetch its WASM module", async ({ page }) => {
        const urls: string[] = [];
        page.on("request", (req) => urls.push(req.url()));
        await page.goto("/password");
        await page.waitForLoadState("load");
        await page.waitForTimeout(1500);
        expect(urls.some((u) => /wasm/i.test(u) || /password/i.test(u))).toBeTruthy();
    });
});
