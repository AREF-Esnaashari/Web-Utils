import { describe, expect, it } from "vitest";
import { UML_SAMPLES } from "@/lib/uml/samples";

describe("UML_SAMPLES", () => {
    it("has a unique id, label and mermaid source for every diagram type", () => {
        const ids = UML_SAMPLES.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids).toEqual(expect.arrayContaining(["class", "sequence", "activity", "state", "usecase"]));
        for (const sample of UML_SAMPLES) {
            expect(sample.label.length).toBeGreaterThan(0);
            expect(sample.source.trim().length).toBeGreaterThan(10);
        }
    });
});
