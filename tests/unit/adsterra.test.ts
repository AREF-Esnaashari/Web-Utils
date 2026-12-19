import { describe, expect, it } from "vitest";
import {
    ADSTERRA_MESSAGE_SOURCE,
    ADSTERRA_UNITS,
    buildAdsterraDocument,
    pickAdsterraUnit,
} from "@/lib/ads/adsterra";

describe("pickAdsterraUnit", () => {
    it("uses the 728x90 leaderboard where it fits", () => {
        expect(pickAdsterraUnit(728)).toBe(ADSTERRA_UNITS.leaderboard);
        expect(pickAdsterraUnit(1100)).toBe(ADSTERRA_UNITS.leaderboard);
    });

    it("falls back to the 300x250 rectangle on narrower screens", () => {
        expect(pickAdsterraUnit(727)).toBe(ADSTERRA_UNITS.rectangle);
        expect(pickAdsterraUnit(300)).toBe(ADSTERRA_UNITS.rectangle);
    });

    it("shows nothing when even the rectangle does not fit", () => {
        expect(pickAdsterraUnit(299)).toBeNull();
        expect(pickAdsterraUnit(0)).toBeNull();
    });
});

describe("buildAdsterraDocument", () => {
    it("embeds the unit's own atOptions and invoke script", () => {
        const html = buildAdsterraDocument(ADSTERRA_UNITS.rectangle);
        expect(html).toContain('"key":"c36e29181b4944f7981903e0f11f2048"');
        expect(html).toContain('"width":300');
        expect(html).toContain('"height":250');
        expect(html).toContain('src="https://bauval.org/22/c36e29181b4944f7981903e0f11f2048"');
        expect(html).toContain(ADSTERRA_MESSAGE_SOURCE);
    });

    it("rejects a key that could break out of the document", () => {
        expect(() => buildAdsterraDocument({ key: '"></script><script>', width: 300, height: 250 })).toThrow();
    });
});
