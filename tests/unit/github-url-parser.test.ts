import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";

const SAMPLE_TEXT = [
    "Hello World",
    "hello world",
].join("\n");

const githubValidUrls = [
    {
        text: "https://github.com/owner/repo",
        expectedType: "repository",
        expectedOwner: "owner",
        expectedRepo: "repo",
    },
    {
        text: "https://github.com/octocat/Hello-World",
        expectedType: "repository",
        expectedOwner: "octocat",
        expectedRepo: "Hello-World",
    },
    {
        text: "https://github.com/owner/repo/issues/123",
        expectedType: "issue",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedNumber: "123",
    },
    {
        text: "https://github.com/openssl/openssl/issues/12345",
        expectedType: "issue",
        expectedOwner: "openssl",
        expectedRepo: "openssl",
        expectedNumber: "12345",
    },
    {
        text: "https://github.com/owner/repo/pull/456",
        expectedType: "pull-request",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedNumber: "456",
    },
    {
        text: "https://github.com/facebook/react/pull/276",
        expectedType: "pull-request",
        expectedOwner: "facebook",
        expectedRepo: "react",
        expectedNumber: "276",
    },
    {
        text: "https://github.com/owner/repo/commit/abc123def456",
        expectedType: "commit",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedCommit: "abc123def456",
    },
    {
        text: "https://github.com/octocat/Hello-World/commit/6dcb09b5b57875e33d66ba7f09dlithium",
        expectedType: "commit",
        expectedOwner: "octocat",
        expectedRepo: "Hello-World",
        expectedCommit: "6dcb09b5b57875e33d66ba7f09dlithium",
    },
    {
        text: "https://github.com/owner/repo/tree/main",
        expectedType: "tree",
        expectedOwner: "owner",
        expectedRepo: "repo",
    },
    {
        text: "https://github.com/owner/repo/tree/main/path/to/file",
        expectedType: "tree",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedPath: "path/to/file",
    },
    {
        text: "https://github.com/owner/repo/blob/main/README.md",
        expectedType: "blob",
        expectedOwner: "owner",
        expectedRepo: "repo",
    },
    {
        text: "https://github.com/owner/repo/blob/main/path/to/file.md",
        expectedType: "blob",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedPath: "path/to/file.md",
    },
    {
        text: "https://github.com/owner/repo/releases/tag/v1.0",
        expectedType: "release",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedTag: "v1.0",
    },
    {
        text: "https://github.com/owner/repo/releases/tag/v2.5.1",
        expectedType: "release",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedTag: "v2.5.1",
    },
    {
        text: "https://github.com/jquery/jquery/tree/master/src",
        expectedType: "tree",
        expectedOwner: "jquery",
        expectedRepo: "jquery",
        expectedPath: "src",
    },
    {
        text: "https://github.com/owner/repo/blob/master/LICENSE",
        expectedType: "blob",
        expectedOwner: "owner",
        expectedRepo: "repo",
        expectedPath: "LICENSE",
    },
];

const githubInvalidUrls = [
    "not-a-url",
    "https://example.com",
    "https://google.com",
    "just-some-text",
    "https://github.com",
    "https://github.com/",
];

describe("Github URL Parser", () => {
    it("parses valid repository URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "repository")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: repository`);
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses issue URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "issue")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: issue`);
            expect(text).toContain(`number: ${urlInfo.expectedNumber}`);
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses pull request URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "pull-request")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: pull-request`);
            expect(text).toContain(`number: ${urlInfo.expectedNumber}`);
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses commit URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "commit")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: commit`);
            expect(text).toContain(`commit: ${urlInfo.expectedCommit}`);
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses tree URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "tree")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: tree`);
            if (urlInfo.expectedPath) {
                expect(text).toContain(`path: ${urlInfo.expectedPath}`);
            }
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses blob URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "blob")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: blob`);
            if (urlInfo.expectedPath) {
                expect(text).toContain(`path: ${urlInfo.expectedPath}`);
            }
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("parses release URLs", async () => {
        for (const urlInfo of githubValidUrls.filter((u) => u.expectedType === "release")) {
            const result = await runCatalogTool("github-url-parser", { files: [], text: urlInfo.text, fields: {} });
            const text = result.text ?? "";
            expect(text).toContain(`owner: ${urlInfo.expectedOwner}`);
            expect(text).toContain(`repo: ${urlInfo.expectedRepo}`);
            expect(text).toContain(`type: release`);
            expect(text).toContain(`tag: ${urlInfo.expectedTag}`);
            expect(text).toContain(`url: ${urlInfo.text}`);
        }
    });

    it("handles invalid URLs gracefully", async () => {
        for (const invalidUrl of githubInvalidUrls) {
            await expect(
                runCatalogTool("github-url-parser", { files: [], text: invalidUrl, fields: {} })
            ).rejects.toThrow("Paste a Github URL.");
        }
    });

    it("handles boundary cases - minimal valid GitHub URL", async () => {
        const result = await runCatalogTool("github-url-parser", { files: [], text: "https://github.com/owner/repo", fields: {} });
        const text = result.text ?? "";
        expect(text).toContain("owner: owner");
        expect(text).toContain("repo: repo");
        expect(text).toContain("type: repository");
    });

    it("handles boundary case - URL without protocol", async () => {
        const result = await runCatalogTool("github-url-parser", { files: [], text: "github.com/owner/repo", fields: {} });
        const text = result.text ?? "";
        expect(text).toContain("owner: owner");
        expect(text).toContain("repo: repo");
    });

    it("handles all catalog tools text output format", async () => {
        const result = await runCatalogTool("github-url-parser", { files: [], text: "https://github.com/owner/repo/issues/42", fields: {} });
        const text = result.text ?? "";
        const lines = text.split("\n");
        expect(lines.some((l) => l.startsWith("owner:"))).toBe(true);
        expect(lines.some((l) => l.startsWith("repo:"))).toBe(true);
        expect(lines.some((l) => l.startsWith("type:"))).toBe(true);
        expect(lines.some((l) => l.startsWith("url:"))).toBe(true);
    });
});
