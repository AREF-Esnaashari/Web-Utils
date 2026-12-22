"use client";

import { FolderTool } from "@/components/tool-kit/folder-tool";

export function FolderSizeAnalyzerPage() {
    return <FolderTool name="Folder Size Analyzer" description="Find which folders and file types take up the most space, without uploading anything." mode="sizes" />;
}
