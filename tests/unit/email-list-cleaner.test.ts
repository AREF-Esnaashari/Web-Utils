import { describe, expect, it } from "vitest";
import {
    cleanEmailList,
    extractEmailEntries,
    isValidEmail,
    normalizeEmail,
} from "@/lib/email-list-cleaner";

describe("email list cleaner", () => {
    it("extracts addresses from names, angle brackets and separators", () => {
        const text = [
            "Ada Lovelace <ada@example.com>",
            "grace@example.org, alan@example.net; edsger@example.io",
            "mailto:ken@example.dev",
        ].join("\n");
        const { valid, invalid } = extractEmailEntries(text);
        expect(valid).toEqual([
            "ada@example.com",
            "grace@example.org",
            "alan@example.net",
            "edsger@example.io",
            "ken@example.dev",
        ]);
        expect(invalid).toEqual([]);
    });

    it("keeps valid but unusual addresses", () => {
        const text = "first.last+tag@sub.example.co.uk o'hara@example.com user_name@example.io";
        expect(cleanEmailList(text).emails).toEqual([
            "first.last+tag@sub.example.co.uk",
            "o'hara@example.com",
            "user_name@example.io",
        ]);
    });

    it("lowercases the domain always and the local part by default", () => {
        expect(cleanEmailList("Alice@Example.COM").emails).toEqual(["alice@example.com"]);
        expect(cleanEmailList("Alice@Example.COM", { lowercase: false }).emails).toEqual(["Alice@example.com"]);
        expect(normalizeEmail("Bob@Example.COM", false)).toBe("Bob@example.com");
    });

    it("removes duplicates ignoring case and keeps the first spelling", () => {
        const result = cleanEmailList("Ada@example.com ada@EXAMPLE.com ADA@example.com bob@example.com", {
            lowercase: false,
        });
        expect(result.emails).toEqual(["Ada@example.com", "bob@example.com"]);
        expect(result.duplicatesRemoved).toBe(2);
        expect(result.totalFound).toBe(4);
    });

    it("keeps duplicates when the option is off", () => {
        const result = cleanEmailList("a@example.com a@example.com", { removeDuplicates: false });
        expect(result.emails).toEqual(["a@example.com", "a@example.com"]);
        expect(result.duplicatesRemoved).toBe(0);
    });

    it("reports invalid entries instead of passing them through", () => {
        const result = cleanEmailList("good@example.com not-an-email bad@domain broken@@example.com user@example");
        expect(result.emails).toEqual(["good@example.com"]);
        expect(result.invalid).toEqual(["bad@domain", "broken@@example.com", "user@example"]);
    });

    it("removes role addresses only when asked", () => {
        const text = "info@example.com sales@example.com ada@example.com";
        expect(cleanEmailList(text).emails).toHaveLength(3);
        const result = cleanEmailList(text, { removeRoleAddresses: true });
        expect(result.emails).toEqual(["ada@example.com"]);
        expect(result.roleRemoved).toBe(2);
    });

    it("sorts the cleaned list on request", () => {
        const result = cleanEmailList("zoe@example.com amy@example.com mo@example.com", { sort: true });
        expect(result.emails).toEqual(["amy@example.com", "mo@example.com", "zoe@example.com"]);
    });

    it("returns an empty result for empty input", () => {
        const result = cleanEmailList("   \n\t ");
        expect(result).toEqual({
            emails: [],
            invalid: [],
            duplicatesRemoved: 0,
            roleRemoved: 0,
            totalFound: 0,
        });
    });

    it("is idempotent on its own output", () => {
        const first = cleanEmailList("Info@Example.com info@example.com ada@example.com bad@x", {
            removeRoleAddresses: true,
            sort: true,
        }).emails.join("\n");
        const second = cleanEmailList(first, { removeRoleAddresses: true, sort: true }).emails.join("\n");
        expect(second).toBe(first);
    });

    it("validates syntax and length boundaries", () => {
        expect(isValidEmail("a@example.com")).toBe(true);
        expect(isValidEmail("a@b.co")).toBe(true);
        expect(isValidEmail("a@localhost")).toBe(false);
        expect(isValidEmail("a@example.c")).toBe(false);
        expect(isValidEmail("a@example.123")).toBe(false);
        expect(isValidEmail(".a@example.com")).toBe(false);
        expect(isValidEmail("a.@example.com")).toBe(false);
        expect(isValidEmail("a..b@example.com")).toBe(false);
        expect(isValidEmail("a@example..com")).toBe(false);
        expect(isValidEmail("a@-example.com")).toBe(false);
        expect(isValidEmail("a@example-.com")).toBe(false);
        expect(isValidEmail("a b@example.com")).toBe(false);
        expect(isValidEmail("plainaddress")).toBe(false);

        const local64 = `${"a".repeat(64)}@example.com`;
        expect(isValidEmail(local64)).toBe(true);
        expect(isValidEmail(`${"a".repeat(65)}@example.com`)).toBe(false);

        const longDomain = `a@${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(63)}.${"e".repeat(59)}.com`;
        expect(longDomain.length).toBeGreaterThan(254);
        expect(isValidEmail(longDomain)).toBe(false);
    });
});
