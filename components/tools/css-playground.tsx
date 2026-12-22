"use client";

import { useEffect, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const HTML = '<div class="card">\n  <h2>Hello CSS</h2>\n  <p>Edit the HTML and CSS to see changes live.</p>\n  <button>Click me</button>\n</div>';
const CSS = "body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 90vh; background: #f1f5f9; }\n.card { background: white; padding: 2rem; border-radius: 1rem; box-shadow: 0 10px 30px #0002; max-width: 22rem; }\nbutton { background: #4f46e5; color: white; border: 0; padding: .6rem 1.2rem; border-radius: .5rem; cursor: pointer; }\nbutton:hover { background: #4338ca; }";

export function CssPlaygroundPage() {
    const [html, setHtml] = useState(HTML);
    const [css, setCss] = useState(CSS);
    const [doc, setDoc] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setDoc(`<!doctype html><html><head><meta charset="utf-8"><style>${css.replace(/<\/style/gi, "")}</style></head><body>${html.replace(/<script[\s\S]*?<\/script>/gi, "")}</body></html>`), 250);
        return () => clearTimeout(t);
    }, [html, css]);

    return (
        <ToolFrame name="CSS Playground" description="Write HTML and CSS and see the result live in a sandboxed preview.">
            <div className="grid gap-4 lg:grid-cols-2">
                <div className="space-y-3">
                    <div className="space-y-1">
                        <Label htmlFor="pg-html">HTML</Label>
                        <Textarea id="pg-html" rows={8} spellCheck={false} className="font-mono text-sm" value={html} onChange={(e) => setHtml(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="pg-css">CSS</Label>
                        <Textarea id="pg-css" rows={12} spellCheck={false} className="font-mono text-sm" value={css} onChange={(e) => setCss(e.target.value)} />
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium">Preview</p>
                    <iframe title="CSS preview" sandbox="" srcDoc={doc} className="h-[34rem] w-full rounded-md border bg-white" />
                    <p className="text-xs text-muted-foreground">Scripts are disabled in the preview.</p>
                </div>
            </div>
        </ToolFrame>
    );
}
