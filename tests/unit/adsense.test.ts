import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("AdSense site snippets", () => {
    it("publishes ads.txt for the live publisher id", () => {
        const adsTxt = readFileSync(join(process.cwd(), "public/ads.txt"), "utf8");
        expect(adsTxt).toContain("google.com, pub-2215957287486434, DIRECT, f08c47fec0942fa0");
    });

    it("puts the AdSense account meta and the pause flag in the root layout head", () => {
        const layout = readFileSync(join(process.cwd(), "app/layout.tsx"), "utf8");
        expect(layout).toContain('name="google-adsense-account"');
        expect(layout).toContain("ca-pub-2215957287486434");
        expect(layout).toContain("pauseAdRequests=1");
        expect(layout).toContain("<AdSenseLoader />");
    });

    it("loads the official AdSense script once, after hydration, without next/script", () => {
        const loader = readFileSync(join(process.cwd(), "components/ads/adsense-loader.tsx"), "utf8");
        expect(loader).toContain(
            "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2215957287486434",
        );
        expect(loader).toContain("useEffect");
        expect(loader).not.toMatch(/from ["']next\/script["']/);
        // The script must be added only once, however many times the loader mounts.
        expect(loader).toContain("document.getElementById(SCRIPT_ID)");
    });
});
