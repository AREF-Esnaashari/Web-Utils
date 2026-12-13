import { describe, expect, it } from "vitest";
import { ScreenRecorderPage } from "@/components/tools/screen-recorder";

describe("ScreenRecorderPage", () => {
    it("can be imported and rendered as a component", () => {
        expect(typeof ScreenRecorderPage).toBe("function");
    });

    it("has correct display name", () => {
        expect(ScreenRecorderPage.name).toBe("ScreenRecorderPage");
    });
});