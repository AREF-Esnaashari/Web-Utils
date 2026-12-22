import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { initSync, PasswordBinding } from "@/wasm/pkg/password/password.js";

beforeAll(() => {
    initSync({ module: readFileSync(join(process.cwd(), "wasm/pkg/password/password_bg.wasm")) });
});

describe("password wasm crate", () => {
    it("generates random passwords from the chosen character sets", () => {
        const a = PasswordBinding.generate_password(24, true, true, true, false);
        const b = PasswordBinding.generate_password(24, true, true, true, false);
        expect(a).toMatch(/^[A-Za-z0-9]{24}$/);
        expect(a).not.toBe(b);
        expect(PasswordBinding.generate_password(16, false, false, true, false)).toMatch(/^\d{16}$/);
        expect(PasswordBinding.generate_password(8, false, false, false, false)).toBe("");
    });

    it("generates passphrases from the word list", () => {
        const phrase = PasswordBinding.generate_passphrase("alpha\nbravo\ncharlie", 4, "-");
        expect(phrase.split("-")).toHaveLength(4);
        expect(phrase.split("-").every((w) => ["alpha", "bravo", "charlie"].includes(w))).toBe(true);
    });
});
