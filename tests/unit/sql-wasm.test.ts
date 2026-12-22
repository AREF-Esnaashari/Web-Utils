import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { initSync, SqlBinding } from "@/wasm/pkg/sql/sql.js";

beforeAll(() => {
    initSync({ module: readFileSync(join(process.cwd(), "wasm/pkg/sql/sql_bg.wasm")) });
});

describe("sql wasm crate", () => {
    it("runs SQLite queries and returns JSON results", () => {
        const db = new SqlBinding();
        const results = JSON.parse(db.exec("CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT); INSERT INTO t(name) VALUES ('a'), ('b'); SELECT id, upper(name) AS n FROM t ORDER BY id;"));
        expect(results[1].changes).toBe(2);
        expect(results[2]).toEqual({ columns: ["id", "n"], rows: [[1, "A"], [2, "B"]], truncated: false });
        expect(SqlBinding.version()).toMatch(/^3\.\d+\.\d+$/);
        db.free();
    });

    it("exports and re-opens a database file", () => {
        const db = new SqlBinding();
        db.exec("CREATE TABLE notes(body TEXT); INSERT INTO notes VALUES ('hello');");
        const bytes = db.export();
        expect(new TextDecoder().decode(bytes.slice(0, 15))).toBe("SQLite format 3");
        const copy = SqlBinding.fromBytes(bytes);
        expect(JSON.parse(copy.exec("SELECT body FROM notes"))[0].rows).toEqual([["hello"]]);
        expect(JSON.parse(copy.schema())[0]).toMatchObject({ name: "notes", type: "table" });
        db.free();
        copy.free();
    });

    it("reports SQL and file errors", () => {
        const db = new SqlBinding();
        expect(() => db.exec("SELEC 1")).toThrow(/syntax error/);
        expect(() => SqlBinding.fromBytes(new Uint8Array(10))).toThrow(/not a SQLite database/);
        db.free();
    });
});
