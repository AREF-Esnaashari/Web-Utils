import { describe, expect, it } from "vitest";
import { parseDdlToTables } from "@/lib/sql-visu/ddl-parser";
import { serializeTablesToDdl } from "@/lib/sql-visu/ddl-serializer";
import { toFriendlyParseError } from "@/lib/sql-visu/friendly-error";
import { parseSelectToFlow } from "@/lib/sql-visu/query-parser";
import { withNewColumn, withNewForeignKey, withNewTable, withoutColumn, withoutForeignKey, withoutTable } from "@/lib/sql-visu/schema-edit";
import type { ParsedTable } from "@/lib/sql-visu/types";

const SCHEMA = `
CREATE TABLE users (
  id INT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE
);
CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2),
  FOREIGN KEY (user_id) REFERENCES users(id)
);`;

describe("parseDdlToTables", () => {
    it("reads tables, columns, constraints and foreign keys", async () => {
        const tables = await parseDdlToTables(SCHEMA, "postgresql");
        expect(tables.map((t) => t.name)).toEqual(["users", "orders"]);
        const email = tables[0].columns.find((c) => c.name === "email")!;
        expect(email).toMatchObject({ isNotNull: true, isUnique: true, isPrimaryKey: false });
        expect(tables[0].columns[0]).toMatchObject({ name: "id", isPrimaryKey: true });
        expect(tables[1].foreignKeys).toEqual([{ columns: ["user_id"], refTable: "users", refColumns: ["id"] }]);
        expect(tables[1].columns.find((c) => c.name === "user_id")!.isForeignKey).toBe(true);
    });

    it("works for every dialect", async () => {
        for (const dialect of ["postgresql", "mysql", "mariadb", "sqlite", "transactsql"] as const) {
            const tables = await parseDdlToTables("CREATE TABLE t (id INT PRIMARY KEY, name VARCHAR(20) NOT NULL);", dialect);
            expect(tables[0].columns.map((c) => c.name), dialect).toEqual(["id", "name"]);
        }
    });
});

describe("serializeTablesToDdl", () => {
    it("round-trips a parsed schema", async () => {
        const tables = await parseDdlToTables(SCHEMA, "postgresql");
        const again = await parseDdlToTables(serializeTablesToDdl(tables, "postgresql"), "postgresql");
        expect(again.map((t) => [t.name, t.columns.map((c) => c.name), t.foreignKeys])).toEqual(
            tables.map((t) => [t.name, t.columns.map((c) => c.name), t.foreignKeys]),
        );
    });

    it("quotes only names that need it, in the dialect's style", () => {
        const tables: ParsedTable[] = [
            { name: "Order Items", columns: [{ name: "id", dataType: "INT", isPrimaryKey: true, isForeignKey: false, isNotNull: true, isUnique: false }], foreignKeys: [] },
        ];
        expect(serializeTablesToDdl(tables, "postgresql")).toContain('"Order Items"');
        expect(serializeTablesToDdl(tables, "mysql")).toContain("`Order Items`");
        expect(serializeTablesToDdl(tables, "transactsql")).toContain("[Order Items]");
        expect(serializeTablesToDdl(tables, "postgresql")).toMatch(/\bid INT PRIMARY KEY\b/);
    });
});

describe("schema edits", () => {
    const base = (): ParsedTable[] => [
        { name: "users", columns: [{ name: "id", dataType: "INT", isPrimaryKey: true, isForeignKey: false, isNotNull: true, isUnique: false }], foreignKeys: [] },
        { name: "orders", columns: [{ name: "id", dataType: "INT", isPrimaryKey: true, isForeignKey: false, isNotNull: true, isUnique: false }, { name: "user_id", dataType: "INT", isPrimaryKey: false, isForeignKey: false, isNotNull: false, isUnique: false }], foreignKeys: [] },
    ];

    it("adds uniquely named tables and columns", () => {
        const two = withNewTable(withNewTable(base()));
        expect(two.slice(2).map((t) => t.name)).toEqual(["new_table", "new_table_2"]);
        const cols = withNewColumn(withNewColumn(base(), "users"), "users")[0].columns.map((c) => c.name);
        expect(cols).toEqual(["id", "new_column", "new_column_2"]);
    });

    it("adds a foreign key once, marks the column, and removes it again", () => {
        let t = withNewForeignKey(base(), "orders", "user_id", "users", "id");
        t = withNewForeignKey(t, "orders", "user_id", "users", "id");
        expect(t[1].foreignKeys).toEqual([{ columns: ["user_id"], refTable: "users", refColumns: ["id"] }]);
        expect(t[1].columns[1].isForeignKey).toBe(true);
        expect(withNewForeignKey(base(), "users", "id", "users", "id")).toEqual(base());
        expect(withoutForeignKey(t, "orders", "user_id", "users", "id")[1].foreignKeys).toEqual([]);
    });

    it("dropping a table removes foreign keys that point at it", () => {
        const t = withNewForeignKey(base(), "orders", "user_id", "users", "id");
        const after = withoutTable(t, "users");
        expect(after.map((x) => x.name)).toEqual(["orders"]);
        expect(after[0].foreignKeys).toEqual([]);
    });

    it("dropping a column removes it", () => {
        expect(withoutColumn(base(), "orders", "user_id")[1].columns.map((c) => c.name)).toEqual(["id"]);
    });
});

describe("parseSelectToFlow", () => {
    it("orders stages the way SQL evaluates them", async () => {
        const flow = await parseSelectToFlow(
            "SELECT u.email, COUNT(*) AS n FROM users u JOIN orders o ON o.user_id = u.id WHERE o.total > 10 GROUP BY u.email HAVING COUNT(*) > 1 ORDER BY n DESC LIMIT 5",
            "postgresql",
        );
        const kinds = flow.stages.map((s) => s.kind);
        const order = ["join", "filter", "groupby", "having", "select", "orderby", "limit"].map((k) => kinds.indexOf(k as never));
        expect(order.every((i) => i >= 0)).toBe(true);
        expect([...order].sort((a, b) => a - b)).toEqual(order);
        expect(kinds.filter((k) => k === "source")).toHaveLength(2);
    });

    it("returns no stages for empty input and rejects non-SELECT statements", async () => {
        expect(await parseSelectToFlow("   ", "mysql")).toEqual({ stages: [] });
        await expect(parseSelectToFlow("DELETE FROM users", "mysql")).rejects.toThrow(/single SELECT/);
    });
});

describe("toFriendlyParseError", () => {
    it("explains unfinished SQL, reserved words and generic syntax errors", () => {
        expect(toFriendlyParseError('Expected ")" but end of input found.')).toMatch(/looks incomplete/);
        expect(toFriendlyParseError('Expected "(" but " " found.')).toMatch(/reserved keyword/);
        expect(toFriendlyParseError('Expected "," but "X" found.')).toMatch(/^There's a syntax error/);
        expect(toFriendlyParseError("Table not found")).toBe("Table not found");
    });
});

describe("layoutErDiagram", () => {
    it("places a referenced table to the left of the table that points at it", async () => {
        const { layoutErDiagram } = await import("@/lib/sql-visu/er-layout");
        const tables = await parseDdlToTables(SCHEMA, "postgresql");
        const laid = layoutErDiagram(tables);
        const users = laid.find((n) => n.table.name === "users")!;
        const orders = laid.find((n) => n.table.name === "orders")!;
        expect(users.x).toBeLessThan(orders.x);
        expect(laid.every((n) => n.width > 0 && n.height > 0)).toBe(true);
    });
});
