"use client";

import { TextEditor } from "@/components/editor/text-editor";

export function EditorTool() {
    return (
        <div className="flex w-full h-full overflow-hidden bg-background">
            <h1 className="sr-only">Online Text Editor</h1>
            <main className="flex-1 overflow-hidden relative">
                <TextEditor />
            </main>
        </div>
    );
}
