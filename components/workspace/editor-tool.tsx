"use client";

import { WorkspaceContainer } from "@/components/workspace/workspace-container";

export function EditorTool() {
    return (
        <div className="flex w-full h-full overflow-hidden bg-background">
            <h1 className="sr-only">Online Code Editor and Formatter</h1>
            <main className="flex-1 overflow-hidden relative">
                <WorkspaceContainer
                    // An expression, not a quoted attribute: JSX attribute strings don't process \n escapes.
                    initialContent={'{\n  "name": "Web Utils Workspace",\n  "status": "Ready"\n}'}
                    initialFormat="json"
                    showPreview={false}
                />
            </main>
        </div>
    );
}
