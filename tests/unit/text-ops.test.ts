import { describe, expect, it } from "vitest";
import { changeCase, countText } from "@/lib/text-ops";

describe("text ops", () => {
    it("counts words, lines and characters", () => {
        const counts = countText("Hello world.\n\nNext line!");
        expect(counts.words).toBe(4);
        expect(counts.lines).toBe(3);
        expect(counts.paragraphs).toBe(2);
        expect(counts.characters).toBeGreaterThan(10);
    });

    it("converts case", () => {
        expect(changeCase("hello world", "upper")).toBe("HELLO WORLD");
        expect(changeCase("hello world", "camel")).toBe("helloWorld");
        expect(changeCase("hello world", "kebab")).toBe("hello-world");
    });
});
