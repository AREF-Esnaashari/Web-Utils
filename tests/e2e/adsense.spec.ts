import { expect, test, type Page } from "@playwright/test";

// AdSense is replaced by a stub that records the width of each ad slot when it is pushed.
// Fluid responsive units throw "Fluid responsive ads must be at least 250px wide:
// availableWidth=0" if pushed while hidden, so the real script must never see such a push.
const STUB = `(() => {
    const previous = window.adsbygoogle || [];
    const pushes = (window.__adPushes = []);
    const queue = {
        pauseAdRequests: previous.pauseAdRequests,
        push() {
            for (const ins of document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])")) {
                pushes.push(Math.round(ins.getBoundingClientRect().width));
                ins.setAttribute("data-adsbygoogle-status", "done");
            }
        },
    };
    window.adsbygoogle = queue;
    for (let i = 0; i < previous.length; i++) queue.push(previous[i]);
})();`;

async function openWithAds(page: Page, { hideAds = false } = {}) {
    const problems: string[] = [];
    page.on("console", (message) => {
        const text = message.text();
        if (/hydrat|data-nscript|availableWidth/i.test(text)) problems.push(text);
    });
    page.on("pageerror", (error) => problems.push(error.message));
    await page.route(/googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/, (route) =>
        route.fulfill({ contentType: "text/javascript", body: STUB }),
    );
    await page.route(/https?:\/\/(www\.googletagmanager\.com|www\.google-analytics\.com)/, (route) => route.abort());
    await page.addInitScript((hide) => {
        window.localStorage.setItem("cookie-consent", "accepted");
        if (hide) {
            document.addEventListener("DOMContentLoaded", () => {
                const style = document.createElement("style");
                style.id = "hide-ads";
                style.textContent = 'aside[aria-label="Advertisement"] { display: none !important; }';
                document.head.appendChild(style);
            });
        }
    }, hideAds);
    // The homepage has no ad; tool pages carry the in-page AdSense slot.
    await page.goto("/json-formatter");
    return problems;
}

const pushes = (page: Page) => page.evaluate(() => (window as unknown as { __adPushes?: number[] }).__adPushes ?? []);

test("loads AdSense once, after hydration, without data-nscript", async ({ page }) => {
    const problems = await openWithAds(page);
    await expect(page.locator('ins.adsbygoogle[data-adsbygoogle-status="done"]')).toHaveCount(1);

    const scripts = page.locator('script[src*="adsbygoogle.js"]');
    await expect(scripts).toHaveCount(1);
    expect(await scripts.first().getAttribute("data-nscript")).toBeNull();

    const widths = await pushes(page);
    expect(widths).toHaveLength(1);
    expect(widths[0]).toBeGreaterThanOrEqual(250);
    expect(problems).toEqual([]);
});

test("waits until a hidden ad slot is wide enough before requesting it", async ({ page }) => {
    const problems = await openWithAds(page, { hideAds: true });
    await expect(page.locator("ins.adsbygoogle")).toHaveCount(1);
    await page.waitForTimeout(500);
    expect(await pushes(page)).toEqual([]);

    await page.evaluate(() => document.getElementById("hide-ads")?.remove());
    await expect.poll(() => pushes(page)).toHaveLength(1);
    expect((await pushes(page))[0]).toBeGreaterThanOrEqual(250);
    expect(problems).toEqual([]);
});
