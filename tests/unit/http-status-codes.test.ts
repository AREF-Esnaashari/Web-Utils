import { describe, expect, it } from "vitest";
import { lookupStatusCode, validateStatusCode, getStatusCodesByCategory, getAllStatusCodes } from "@/lib/http-status-codes";

describe("HTTP Status Codes", () => {
    describe("lookupStatusCode", () => {
        it("looks up a valid status code", () => {
            const result = lookupStatusCode("200");
            expect(result).not.toBeNull();
            expect(result).toEqual({ description: "OK", category: "2xx" });
        });

        it("looks up another valid status code", () => {
            const result = lookupStatusCode("404");
            expect(result).not.toBeNull();
            expect(result).toEqual({ description: "Not Found", category: "4xx" });
        });

        it("looks up a 1xx status code", () => {
            const result = lookupStatusCode("100");
            expect(result).not.toBeNull();
            expect(result).toEqual({ description: "Continue", category: "1xx" });
        });

        it("looks up a 5xx status code", () => {
            const result = lookupStatusCode("500");
            expect(result).not.toBeNull();
            expect(result).toEqual({ description: "Internal Server Error", category: "5xx" });
        });

        it("returns null for invalid status code", () => {
            const result = lookupStatusCode("999");
            expect(result).toBeNull();
        });

        it("returns null for empty string", () => {
            const result = lookupStatusCode("");
            expect(result).toBeNull();
        });

        it("returns null for whitespace-only string", () => {
            const result = lookupStatusCode("   ");
            expect(result).toBeNull();
        });

        it("trims the input", () => {
            const result = lookupStatusCode(" 200 ");
            expect(result).not.toBeNull();
            expect(result).toEqual({ description: "OK", category: "2xx" });
        });
    });

    describe("validateStatusCode", () => {
        it("validates a valid status code", () => {
            expect(validateStatusCode("200")).toBe(true);
            expect(validateStatusCode("404")).toBe(true);
        });

        it("invalidates an invalid status code", () => {
            expect(validateStatusCode("999")).toBe(false);
        });

        it("invalidates an empty string", () => {
            expect(validateStatusCode("")).toBe(false);
        });

        it("invalidates a whitespace-only string", () => {
            expect(validateStatusCode("   ")).toBe(false);
        });
    });

    describe("getStatusCodesByCategory", () => {
        it("returns 1xx status codes", () => {
            const codes = getStatusCodesByCategory("1xx");
            expect(codes).toHaveProperty("100");
            expect(codes).toHaveProperty("101");
            expect(codes).toHaveProperty("102");
            expect(codes).toHaveProperty("103");
        });

        it("returns 2xx status codes", () => {
            const codes = getStatusCodesByCategory("2xx");
            expect(codes).toHaveProperty("200");
            expect(codes).toHaveProperty("201");
            expect(codes).toHaveProperty("204");
        });

        it("returns 3xx status codes", () => {
            const codes = getStatusCodesByCategory("3xx");
            expect(codes).toHaveProperty("301");
            expect(codes).toHaveProperty("302");
            expect(codes).toHaveProperty("304");
        });

        it("returns 4xx status codes", () => {
            const codes = getStatusCodesByCategory("4xx");
            expect(codes).toHaveProperty("400");
            expect(codes).toHaveProperty("404");
            expect(codes).toHaveProperty("418");
        });

        it("returns 5xx status codes", () => {
            const codes = getStatusCodesByCategory("5xx");
            expect(codes).toHaveProperty("500");
            expect(codes).toHaveProperty("503");
        });
    });

    describe("getAllStatusCodes", () => {
        it("returns all status codes", () => {
            const codes = getAllStatusCodes();
            expect(Object.keys(codes).length).toBeGreaterThan(50);
            expect(codes["200"]).toEqual({ description: "OK", category: "2xx" });
            expect(codes["404"]).toEqual({ description: "Not Found", category: "4xx" });
            expect(codes["500"]).toEqual({ description: "Internal Server Error", category: "5xx" });
        });
    });
});