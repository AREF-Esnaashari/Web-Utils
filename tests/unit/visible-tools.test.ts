import { describe, expect, it } from "vitest";
import { TOOLS } from "@/lib/constants/tools";
import { HOME_DEFAULT_CATEGORY, HOME_INITIAL_TOOLS, HOME_PAGE_TOOLS, sliceToolGroups } from "@/lib/visible-tools";

describe("homepage tool windowing", () => {
    it("keeps the first paint smaller than the full catalog", () => {
        expect(TOOLS.length).toBeGreaterThan(800);
        expect(HOME_INITIAL_TOOLS).toBeLessThan(TOOLS.length);
        expect(HOME_PAGE_TOOLS).toBeGreaterThan(0);
        expect(HOME_DEFAULT_CATEGORY).toBe("ready");
    });

    it("slices grouped tools without dropping earlier categories", () => {
        const groups = [
            { id: "a", tools: [1, 2, 3] },
            { id: "b", tools: [4, 5, 6, 7] },
            { id: "c", tools: [8, 9] },
        ];
        const first = sliceToolGroups(groups, 4);
        expect(first.total).toBe(9);
        expect(first.hasMore).toBe(true);
        expect(first.groups).toEqual([
            { id: "a", tools: [1, 2, 3] },
            { id: "b", tools: [4] },
        ]);
        const all = sliceToolGroups(groups, 9);
        expect(all.hasMore).toBe(false);
        expect(all.groups).toHaveLength(3);
        expect(sliceToolGroups(groups, 0).groups).toEqual([]);
    });
});
