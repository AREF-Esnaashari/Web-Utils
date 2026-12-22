"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { markdownToHtml } from "@/lib/parsers";

const STORAGE_KEY = "wu-markdown-editor";
const SAMPLE = "# Hello, Markdown\n\nWrite on the left and see the **preview** on the right.\n\n- Lists\n- [Links](https://example.com)\n- `inline code`\n\n| Column | Value |\n| --- | ---: |\n| A | 1 |\n\n```js\nconsole.log(\"code blocks\");\n```\n";
const BUTTON_CLASS = "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function download(name: string, text: string, type: string) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}

export function MarkdownEditorPage() {
    const id = useId();
    const [text, setText] = useState(SAMPLE);
    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved !== null) setText(saved);
        } catch {
            /* storage is optional */
        }
    }, []);
    useEffect(() => {
        const t = window.setTimeout(() => {
            try {
                window.localStorage.setItem(STORAGE_KEY, text);
            } catch {
                /* storage is optional */
            }
        }, 400);
        return () => window.clearTimeout(t);
    }, [text]);
    // Safe: markdownToHtml escapes all raw HTML and only emits its own tags with sanitised URLs.
    const html = useMemo(() => markdownToHtml(text, { ids: "true" }), [text]);
    const words = (text.match(/\S+/g) ?? []).length;
    return (
        <ToolFrame name="Markdown Editor" description="Write Markdown with a live preview. Your draft is saved in this browser only.">
            <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                    <button type="button" className={BUTTON_CLASS} onClick={() => download("document.md", text, "text/markdown")}>Download .md</button>
                    <button type="button" className={BUTTON_CLASS} onClick={() => download("document.html", html, "text/html")}>Download HTML</button>
                    <button type="button" className={BUTTON_CLASS} onClick={() => void navigator.clipboard?.writeText(html)}>Copy HTML</button>
                    <button type="button" className={BUTTON_CLASS} onClick={() => setText("")}>Clear</button>
                    <span className="ml-auto self-center text-xs text-muted-foreground">{words} words · {text.length} characters</span>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-md`}>Markdown</Label>
                        <textarea id={`${id}-md`} spellCheck className="block h-[32rem] w-full resize-y rounded-md border bg-background p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={text} onChange={(e) => setText(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm font-medium">Preview</p>
                        <article
                            className="prose prose-sm h-[32rem] max-w-none overflow-auto rounded-md border p-4 dark:prose-invert [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_pre]:overflow-auto [&_pre]:bg-muted [&_pre]:p-3 [&_table]:w-full [&_td]:border [&_td]:px-2 [&_th]:border [&_th]:px-2"
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
