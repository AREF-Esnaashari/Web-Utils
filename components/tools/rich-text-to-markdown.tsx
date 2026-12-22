"use client";

import { useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { htmlToMarkdown } from "@/lib/html-to-markdown";

export function RichTextToMarkdownPage() {
    const editor = useRef<HTMLDivElement>(null);
    const [md, setMd] = useState("");
    const [copied, setCopied] = useState(false);

    const convert = () => {
        const html = editor.current?.innerHTML ?? "";
        setMd(htmlToMarkdown(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")));
        setCopied(false);
    };

    return (
        <ToolFrame name="Rich Text To Markdown" description="Paste formatted text from Google Docs, Word, email or a web page and get clean Markdown.">
            <div className="grid gap-4 lg:grid-cols-2">
                <div className="space-y-1">
                    <Label id="rt-label">Paste rich text here</Label>
                    <div
                        ref={editor}
                        role="textbox"
                        aria-multiline="true"
                        aria-labelledby="rt-label"
                        contentEditable
                        suppressContentEditableWarning
                        onInput={convert}
                        onPaste={() => setTimeout(convert, 0)}
                        className="prose prose-sm min-h-64 max-w-none overflow-auto rounded-md border bg-background p-3 dark:prose-invert focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="rt-md">Markdown</Label>
                    <Textarea id="rt-md" rows={14} className="font-mono text-sm" value={md} readOnly />
                    <div className="flex gap-2">
                        <Button type="button" disabled={!md} onClick={() => void navigator.clipboard.writeText(md).then(() => setCopied(true))}>
                            {copied ? "Copied" : "Copy Markdown"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                if (editor.current) editor.current.innerHTML = "";
                                setMd("");
                            }}
                        >
                            Clear
                        </Button>
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
