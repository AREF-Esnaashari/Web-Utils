import { describe, expect, it } from "vitest";
import {
    activeTab,
    addTab,
    closeTab,
    createInitialTabs,
    downloadName,
    languageForFormat,
    parseSavedTabs,
    renameTab,
    selectTab,
    updateTab,
} from "@/lib/editor-tabs";

describe("text editor tabs", () => {
    it("starts with one empty plain-text tab, not JSON", () => {
        const state = createInitialTabs();
        expect(state.tabs).toHaveLength(1);
        expect(activeTab(state)).toMatchObject({ name: "Untitled 1", content: "", language: "plaintext" });
    });

    it("adds tabs with new names and switches to them", () => {
        let state = addTab(createInitialTabs());
        state = addTab(state);
        expect(state.tabs.map((tab) => tab.name)).toEqual(["Untitled 1", "Untitled 2", "Untitled 3"]);
        expect(activeTab(state).name).toBe("Untitled 3");
        state = selectTab(state, "tab-1");
        expect(activeTab(state).name).toBe("Untitled 1");
    });

    it("keeps content and language per tab", () => {
        let state = addTab(createInitialTabs());
        state = updateTab(state, "tab-1", { content: "hello", language: "markdown" });
        expect(state.tabs[0]).toMatchObject({ content: "hello", language: "markdown" });
        expect(state.tabs[1]).toMatchObject({ content: "", language: "plaintext" });
    });

    it("closes a tab and activates its neighbour", () => {
        let state = addTab(addTab(createInitialTabs()));
        state = selectTab(state, "tab-2");
        state = closeTab(state, "tab-2");
        expect(state.tabs.map((tab) => tab.id)).toEqual(["tab-1", "tab-3"]);
        expect(state.activeId).toBe("tab-3");
        state = closeTab(state, "tab-3");
        expect(state.activeId).toBe("tab-1");
    });

    it("opens a fresh tab when the last one is closed, without reusing a name", () => {
        const state = closeTab(createInitialTabs(), "tab-1");
        expect(state.tabs).toHaveLength(1);
        expect(activeTab(state).name).toBe("Untitled 2");
    });

    it("renames, ignoring blank names", () => {
        let state = renameTab(createInitialTabs(), "tab-1", "  notes.md ");
        expect(activeTab(state).name).toBe("notes.md");
        state = renameTab(state, "tab-1", "   ");
        expect(activeTab(state).name).toBe("notes.md");
    });

    it("adds the language's extension on download only when the name has none", () => {
        expect(downloadName({ id: "a", name: "Untitled 1", content: "", language: "plaintext" })).toBe("Untitled 1.txt");
        expect(downloadName({ id: "a", name: "query", content: "", language: "sql" })).toBe("query.sql");
        expect(downloadName({ id: "a", name: "notes.md", content: "", language: "plaintext" })).toBe("notes.md");
    });

    it("restores saved tabs and survives bad data", () => {
        const saved = addTab(createInitialTabs(), { name: "a.txt", content: "x" });
        expect(parseSavedTabs(JSON.stringify(saved))).toEqual(saved);
        expect(parseSavedTabs(null)).toEqual(createInitialTabs());
        expect(parseSavedTabs("not json")).toEqual(createInitialTabs());
        expect(parseSavedTabs(JSON.stringify({ tabs: [{ id: 1 }] }))).toEqual(createInitialTabs());
    });
});

describe("languageForFormat", () => {
    it("maps viewer formats handed over by Open in Editor", () => {
        expect(languageForFormat("html")).toBe("html");
        expect(languageForFormat("svg")).toBe("xml");
        expect(languageForFormat("golang")).toBe("go");
        expect(languageForFormat("csv")).toBe("plaintext");
        expect(languageForFormat("nope")).toBe("plaintext");
    });
});
