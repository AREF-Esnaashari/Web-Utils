import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";

const SAMPLE_URL = "https://api.example.com/users";

describe("fetch-code-generator", () => {
    it("generates fetch code with default options", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: {},
        });
        expect(result.text).toContain("fetch('");
        expect(result.text).toContain(SAMPLE_URL);
        expect(result.text).toContain("method: 'GET'");
        expect(result.text).toContain(".then(response => response.json())");
        expect(result.text).toContain(".then(data => console.log(data))");
        expect(result.text).toContain(".catch(error => console.error('Error:', error))");
    });

    it("generates fetch code with POST method", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { method: "POST" },
        });
        expect(result.text).toContain("method: 'POST'");
    });

    it("generates fetch code with custom headers", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { headers: "Content-Type: application/json" },
        });
        expect(result.text).toContain("'Content-Type': 'application/json'");
    });

    it("generates fetch code with body", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { body: JSON.stringify({ name: "test" }) },
        });
        expect(result.text).toContain("body:");
        expect(result.text).toContain("name");
    });

    it("throws error when URL is missing", async () => {
        await expect(
            runCatalogTool("fetch-code-generator", {
                files: [],
                text: "",
                fields: {},
            }),
        ).rejects.toThrow("Enter a URL.");
    });

    it("generates fetch code with PUT method", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { method: "PUT" },
        });
        expect(result.text).toContain("method: 'PUT'");
    });

    it("generates fetch code with DELETE method", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { method: "DELETE" },
        });
        expect(result.text).toContain("method: 'DELETE'");
    });

    it("includes headers in fetch code output", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { headers: "Authorization: Bearer token123\nContent-Type: application/json" },
        });
        expect(result.text).toContain("'Authorization': 'Bearer token123'");
        expect(result.text).toContain("'Content-Type': 'application/json'");
    });
});
describe("fetch-code-generator escaping and body", () => {
    it("sends a JSON body with JSON.stringify instead of a bare object literal", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { method: "POST", body: '{"name":"test"}' },
        });
        expect(result.text).toContain("body: JSON.stringify({");
        expect(result.text).toContain('"name": "test"');
        expect(result.text).not.toMatch(/body: \{/);
    });

    it("sends any other body as a string literal", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: { method: "POST", body: "a=1&b=it's" },
        });
        expect(result.text).toContain("body: 'a=1&b=it\\'s',");
    });

    it("escapes quotes in the URL and header values so the code still parses", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: "https://example.com/?q=it's",
            fields: { headers: "X-Note: don't" },
        });
        expect(result.text).toContain("fetch('https://example.com/?q=it\\'s', {");
        expect(result.text).toContain("'X-Note': 'don\\'t',");
        expect(() => new Function(result.text ?? "")).not.toThrow();
    });
});
