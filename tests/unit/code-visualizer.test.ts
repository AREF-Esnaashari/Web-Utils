import { describe, expect, it } from "vitest";
import { layoutStep } from "@/lib/code-visualizer/layout";
import { traceJavaScript } from "@/lib/code-visualizer/js-tracer";
import type { ExecutionStep } from "@/lib/code-visualizer/types";

const step = (partial: Partial<ExecutionStep> = {}): ExecutionStep => ({
    line: 1,
    event: "line",
    frames: [{ id: "global", name: "global", variables: [{ name: "x", value: { kind: "primitive", display: "1", type: "number" } }] }],
    heap: {},
    stdout: "",
    ...partial,
});

describe("layoutStep", () => {
    it("stacks frames top to bottom and places heap objects to the right", () => {
        const laid = layoutStep(
            step({
                frames: [
                    { id: "global", name: "global", variables: [] },
                    { id: "f", name: "add", variables: [{ name: "a", value: { kind: "ref", objectId: "obj1" } }] },
                ],
                heap: {
                    obj1: { id: "obj1", kind: "list", label: "list", entries: [{ key: "0", value: { kind: "primitive", display: "1", type: "number" } }] },
                },
            }),
        );
        expect(laid.frames).toHaveLength(2);
        expect(laid.frames[1].y).toBeGreaterThan(laid.frames[0].y);
        expect(laid.heap[0].x).toBeGreaterThan(laid.frames[0].width);
    });
});

describe("traceJavaScript", () => {
    it("records steps and locals for a short program", async () => {
        // Locals are snapshotted at the start of each statement, so the
        // assignment is visible on the statement that runs after it.
        const result = await traceJavaScript("var n = 4;\nn;");
        expect(result.error).toBeNull();
        expect(result.steps.length).toBeGreaterThan(1);
        const last = result.steps[result.steps.length - 1];
        const displays = last.frames.flatMap((f) =>
            f.variables.map((v) => (v.value.kind === "primitive" ? `${v.name}=${v.value.display}` : "")),
        );
        expect(displays.some((d) => d === "n=4")).toBe(true);
    });

    it("returns a parse error for invalid syntax", async () => {
        const result = await traceJavaScript("function (");
        expect(result.steps).toEqual([]);
        expect(result.error).toMatch(/./);
    });
});
