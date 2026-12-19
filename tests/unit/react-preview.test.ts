import { describe, expect, it } from "vitest";
import {
    buildImportMap,
    buildReactPreviewDocument,
    collectImportSpecifiers,
    compileReactSource,
} from "@/lib/react-preview";

const SAMPLE = `import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import './styles.css';

type Props = { label?: string };

export default function App({ label = "Count" }: Props) {
  const [count, setCount] = useState<number>(0);
  return <button onClick={() => setCount(c => c + 1)}><Zap />{label}: {count}</button>;
}`;

describe("compileReactSource", () => {
    it("strips types and compiles JSX to the automatic runtime", async () => {
        const code = await compileReactSource(SAMPLE);
        expect(code).toContain("react/jsx-runtime");
        expect(code).not.toContain("<button");
        expect(code).not.toContain("type Props");
        expect(code).toContain("export default function App");
    });

    it("throws on invalid JSX", async () => {
        await expect(compileReactSource("export default () => <div>")).rejects.toThrow();
    });
});

describe("buildImportMap", () => {
    it("pins React and loads other packages from esm.sh with React external", async () => {
        const imports = buildImportMap(collectImportSpecifiers(await compileReactSource(SAMPLE)));
        expect(imports.react).toBe("https://esm.sh/react@19.2.3");
        expect(imports["lucide-react"]).toBe("https://esm.sh/lucide-react?external=react,react-dom");
        expect(imports["./styles.css"]).toMatch(/^data:text\/javascript,/);
    });

    it("leaves relative and URL imports alone", () => {
        const imports = buildImportMap(["./Button", "https://example.com/x.js"]);
        expect(imports["./Button"]).toBeUndefined();
        expect(imports["https://example.com/x.js"]).toBeUndefined();
    });
});

describe("buildReactPreviewDocument", () => {
    it("embeds the code so it cannot close its script element", () => {
        const html = buildReactPreviewDocument({ code: 'const s = "</script><img src=x onerror=alert(1)>";' });
        expect(html).toContain('<script type="importmap">');
        expect(html).toContain("cdn.tailwindcss.com");
        expect(html.match(/<\/script>/g)).toHaveLength(4);
        expect(html).not.toContain("<img src=x");
    });

    it("shows a compile error instead of code", () => {
        const html = buildReactPreviewDocument({ error: "Unexpected token (1:26)" });
        expect(html).toContain("Unexpected token (1:26)");
        expect(html).not.toContain('"code"');
    });
});
