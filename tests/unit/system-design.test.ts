import { describe, expect, it } from "vitest";
import {
    COMPONENT_KINDS,
    NODE_HEIGHT,
    NODE_WIDTH,
    TEMPLATES,
    boxExit,
    diagramToSvg,
    isComponentKind,
    parseDiagram,
    serializeDiagram,
} from "@/lib/system-design";

describe("templates", () => {
    it.each(TEMPLATES.map((t) => [t.id, t] as const))("%s only uses known kinds and connects existing nodes", (_, t) => {
        const ids = new Set(t.diagram.nodes.map((n) => n.id));
        expect(ids.size).toBe(t.diagram.nodes.length);
        for (const n of t.diagram.nodes) expect(isComponentKind(n.kind)).toBe(true);
        for (const e of t.diagram.edges) {
            expect(ids.has(e.source)).toBe(true);
            expect(ids.has(e.target)).toBe(true);
        }
    });
});

describe("serializeDiagram / parseDiagram", () => {
    it("round-trips every template", () => {
        for (const t of TEMPLATES) expect(parseDiagram(serializeDiagram(t.diagram))).toEqual(t.diagram);
    });

    it("fills in a missing label from the kind and a missing edge id", () => {
        const d = parseDiagram(JSON.stringify({ nodes: [{ id: "a", kind: "cache", x: 0, y: 0 }, { id: "b", kind: "queue", x: 1, y: 1 }], edges: [{ source: "a", target: "b" }] }));
        expect(d.nodes[0].label).toBe(COMPONENT_KINDS.cache.label);
        expect(d.edges[0].id).toBe("e1");
    });

    it.each([
        ["not json", /not valid JSON/],
        ["{}", /"nodes" and "edges"/],
        ['{"nodes":[{"id":"a","kind":"spaceship","x":0,"y":0}],"edges":[]}', /unknown kind "spaceship"/],
        ['{"nodes":[{"id":"a","kind":"cache","x":0,"y":0},{"id":"a","kind":"cache","x":0,"y":0}],"edges":[]}', /share the id "a"/],
        ['{"nodes":[{"id":"a","kind":"cache","x":"left","y":0}],"edges":[]}', /numeric x and y/],
        ['{"nodes":[{"id":"a","kind":"cache","x":0,"y":0}],"edges":[{"source":"a","target":"zz"}]}', /doesn't exist/],
    ])("rejects %s", (json, message) => {
        expect(() => parseDiagram(json)).toThrow(message);
    });

    it("doesn't treat inherited object keys as component kinds", () => {
        expect(isComponentKind("toString")).toBe(false);
    });
});

describe("boxExit", () => {
    it("leaves through the side facing the target", () => {
        expect(boxExit(0, 0, 1000, 0)).toEqual([NODE_WIDTH / 2, 0]);
        expect(boxExit(0, 0, 0, -1000)).toEqual([0, -NODE_HEIGHT / 2]);
        expect(boxExit(5, 5, 5, 5)).toEqual([5, 5]);
    });
});

describe("diagramToSvg", () => {
    it("draws every node and edge, dashes async edges and escapes labels", () => {
        const svg = diagramToSvg({
            nodes: [
                { id: "a", kind: "service", label: "A & <B>", x: 0, y: 0 },
                { id: "b", kind: "queue", label: "Jobs", x: 300, y: 0 },
            ],
            edges: [{ id: "e1", source: "a", target: "b", label: "enqueue", async: true }],
        });
        expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
        expect(svg).toContain("A &amp; &lt;B&gt;");
        expect(svg).toContain('stroke-dasharray="6 4"');
        expect(svg).toContain(">enqueue</text>");
        expect(svg.match(/<line /g)).toHaveLength(1);
        expect(new DOMParserLike(svg).wellFormed).toBe(true);
    });

    it("produces a valid document for an empty diagram", () => {
        expect(diagramToSvg({ nodes: [], edges: [] })).toMatch(/^<svg[^>]+width="\d+"[^>]+height="\d+"/);
    });
});

// A tiny well-formedness check (vitest runs in Node without a DOM): every
// opened tag is closed in order.
class DOMParserLike {
    wellFormed: boolean;
    constructor(xml: string) {
        const stack: string[] = [];
        let ok = true;
        for (const m of xml.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) {
            const [, closing, name, selfClosing] = m;
            if (selfClosing) continue;
            if (closing) ok &&= stack.pop() === name;
            else stack.push(name);
        }
        this.wellFormed = ok && stack.length === 0;
    }
}
