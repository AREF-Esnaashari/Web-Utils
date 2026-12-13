import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";

const SAMPLE_URL = "https://api.example.com/users";
const SAMPLE_METHOD = "POST";
const SAMPLE_HEADERS = "Content-Type: application/json";
const SAMPLE_BODY = JSON.stringify({ name: "web utils" });

describe("fetch-code-generator", () => {
    it("generates fetch code with default options", async () => {
        const result = await runCatalogTool("fetch-code-generator", {
            files: [],
            text: SAMPLE_URL,
            fields: {},
        });
        expect(result.text).toContention("fetch('");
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