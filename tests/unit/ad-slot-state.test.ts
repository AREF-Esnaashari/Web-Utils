import { describe, expect, it } from "vitest";
import { isEmptyAdSlot } from "@/lib/ads/ad-slot-state";

describe("isEmptyAdSlot", () => {
    it("treats an unfilled AdSense response as empty", () => {
        expect(isEmptyAdSlot("unfilled", "block")).toBe(true);
    });

    it("treats a slot hidden by an ad blocker as empty", () => {
        expect(isEmptyAdSlot(null, "none")).toBe(true);
    });

    it("keeps a filled slot and one still waiting for its ad", () => {
        expect(isEmptyAdSlot("filled", "block")).toBe(false);
        expect(isEmptyAdSlot(null, "block")).toBe(false);
    });
});
