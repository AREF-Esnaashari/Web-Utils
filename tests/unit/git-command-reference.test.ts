import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";
import { catalogSpec } from "@/lib/catalog-kind";
import {
    GIT_COMMANDS,
    GIT_COMMAND_CATEGORIES,
    explainGitCommand,
    formatGitCommand,
    gitCommandsByCategory,
    gitSubcommand,
    lookupGitCommand,
    runGitCommandReference,
    searchGitCommands,
} from "@/lib/git-command-reference";

const BY_NAME = new Set(GIT_COMMANDS.map((entry) => entry.command));

describe("git command reference", () => {
    it("has the developer text catalog spec", () => {
        const spec = catalogSpec("git-command-reference");
        expect(spec.op).toBe("developer");
        expect(spec.ui).toBe("text");
    });

    it("every entry is well-formed, unique and in a known category", () => {
        const commands = GIT_COMMANDS.map((entry) => entry.command);
        expect(new Set(commands).size).toBe(commands.length);
        for (const entry of GIT_COMMANDS) {
            expect(entry.syntax.startsWith(`git ${entry.command}`), entry.command).toBe(true);
            expect(entry.example.startsWith(`git ${entry.command}`), entry.command).toBe(true);
            expect(entry.description.length).toBeGreaterThan(10);
            expect(GIT_COMMAND_CATEGORIES).toContain(entry.category);
        }
        // Core commands from the original issue must be present.
        for (const expected of ["clone", "status", "commit", "push", "pull", "branch", "merge", "log"]) {
            expect(BY_NAME.has(expected), expected).toBe(true);
        }
    });

    it("looks up commands with or without the git prefix and with arguments", () => {
        expect(lookupGitCommand("git clone")?.command).toBe("clone");
        expect(lookupGitCommand("clone")?.command).toBe("clone");
        expect(lookupGitCommand("GIT STATUS")?.command).toBe("status");
        expect(lookupGitCommand("  git pull origin main  ")?.command).toBe("pull");
        expect(lookupGitCommand("git sparse-checkout set lib")?.command).toBe("sparse-checkout");
        expect(lookupGitCommand("git log --oneline -10")?.command).toBe("log");
        expect(gitSubcommand("")).toBe("");
        expect(gitSubcommand("git")).toBe("");
    });

    it("reports unknown and empty input explicitly instead of guessing", () => {
        expect(lookupGitCommand("git frobnicate")).toBeUndefined();
        expect(lookupGitCommand("")).toBeUndefined();
        expect(lookupGitCommand("git kill")).toBeUndefined();
        expect(explainGitCommand("git frobnicate")).toContain("Unknown command");
        expect(explainGitCommand("")).toContain("Enter a git command");
        expect(runGitCommandReference("")).toContain("Enter a git command");
        expect(runGitCommandReference("\n\n   \n")).toContain("Enter a git command");
    });

    it("explains multiple lines, including bare subcommands", () => {
        const result = runGitCommandReference("git status\ngit commit\nclone");
        expect(result).toMatch(/git status —/);
        expect(result).toMatch(/git commit —/);
        expect(result).toMatch(/git clone —/);
        expect(result.split("\n")).toHaveLength(3);
    });

    it("formats an entry with description, syntax and example", () => {
        const entry = lookupGitCommand("git clone");
        expect(entry).toBeDefined();
        const formatted = formatGitCommand(entry!);
        expect(formatted).toContain("git clone —");
        expect(formatted).toContain("Syntax: git clone");
        expect(formatted).toContain("Example: git clone");
    });

    it("searches by command, keyword and category, case-insensitively", () => {
        expect(searchGitCommands("").length).toBe(GIT_COMMANDS.length);
        expect(searchGitCommands("REMOTE").map((e) => e.command)).toContain("remote");
        expect(searchGitCommands("undo").map((e) => e.command)).toEqual(
            expect.arrayContaining(["revert"]),
        );
        expect(searchGitCommands("no-such-term-xyz")).toEqual([]);
        expect(searchGitCommands("git clone url").map((e) => e.command)).toContain("clone");
    });

    it("filters by category, with All returning everything", () => {
        expect(gitCommandsByCategory("All").length).toBe(GIT_COMMANDS.length);
        expect(gitCommandsByCategory("").length).toBe(GIT_COMMANDS.length);
        const syncing = gitCommandsByCategory("Syncing");
        expect(syncing.map((e) => e.command)).toEqual(expect.arrayContaining(["fetch", "pull", "push"]));
        expect(syncing.every((e) => e.category === "Syncing")).toBe(true);
        expect(gitCommandsByCategory("No such category")).toEqual([]);
    });

    it("runs through runCatalogTool like the previous implementation", async () => {
        const single = await runCatalogTool("git-command-reference", { files: [], text: "git clone", fields: {} });
        expect(single.text).toContain("clone");
        expect(single.text).toContain("git");

        const withArgs = await runCatalogTool("git-command-reference", {
            files: [],
            text: "git pull origin main",
            fields: {},
        });
        expect(withArgs.text).toMatch(/git pull —/);

        const empty = await runCatalogTool("git-command-reference", { files: [], text: "", fields: {} });
        expect(empty.text).toContain("Enter a git command");

        const unknown = await runCatalogTool("git-command-reference", {
            files: [],
            text: "git frobnicate",
            fields: {},
        });
        expect(unknown.text).toContain("Unknown command");
    });
});

