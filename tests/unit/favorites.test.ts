import { describe, expect, it } from "vitest";
import { parseFavorites, toggleFavoriteId } from "@/lib/favorites";

const known = ["editor", "draw-tool", "catalog-merge-pdf"];

describe("favorites", () => {
    it("parses a list of known ids and drops duplicates", () => {
        expect(parseFavorites(JSON.stringify(["editor", "editor", "draw-tool"]), known)).toEqual([
            "editor",
            "draw-tool",
        ]);
    });

    it("ignores unknown ids and invalid payloads", () => {
        expect(parseFavorites(JSON.stringify(["nope", 1, "editor"]), known)).toEqual(["editor"]);
        expect(parseFavorites("not-json", known)).toEqual([]);
        expect(parseFavorites(JSON.stringify({ editor: true }), known)).toEqual([]);
        expect(parseFavorites(null, known)).toEqual([]);
    });

    it("toggles an id on and off", () => {
        expect(toggleFavoriteId(["editor"], "draw-tool")).toEqual(["editor", "draw-tool"]);
        expect(toggleFavoriteId(["editor", "draw-tool"], "editor")).toEqual(["draw-tool"]);
    });
});
