import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS, buildCanvasFilter, formatTime, withExtension } from "@/app/video-editor/_components/types";

describe("buildCanvasFilter", () => {
    it("emits CSS filter functions in preview order", () => {
        expect(buildCanvasFilter(DEFAULT_FILTERS)).toBe("brightness(100%) contrast(100%) saturate(100%)");
        expect(
            buildCanvasFilter({ ...DEFAULT_FILTERS, brightness: 80, grayscale: true, invert: true }),
        ).toBe("brightness(80%) contrast(100%) saturate(100%) grayscale(100%) invert(100%)");
    });
});

describe("withExtension", () => {
    it("replaces an existing extension and falls back to video", () => {
        expect(withExtension("clip.mp4", "webm")).toBe("clip.webm");
        expect(withExtension("", "webm")).toBe("video.webm");
        expect(withExtension("noext", "webm")).toBe("noext.webm");
    });
});

describe("formatTime", () => {
    it("formats mm:ss from seconds", () => {
        expect(formatTime(0)).toBe("0:00");
        expect(formatTime(65)).toBe("1:05");
        expect(formatTime(-3)).toBe("0:00");
    });
});
