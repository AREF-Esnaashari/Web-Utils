"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/lib/download";
import { folderSizes, folderTree, formatSize, type PathSize } from "@/lib/file-bytes";

type Mode = "tree" | "sizes" | "overview";

function Bar({ value, max }: { value: number; max: number }) {
    return (
        <div className="h-2 w-full rounded bg-muted" aria-hidden="true">
            <div className="h-2 rounded bg-primary" style={{ width: `${max ? Math.max(1, (value / max) * 100) : 0}%` }} />
        </div>
    );
}

export function FolderTool({ name, description, mode }: { name: string; description: string; mode: Mode }) {
    const id = useId();
    const [items, setItems] = useState<PathSize[]>([]);
    const [root, setRoot] = useState("");
    const [depth, setDepth] = useState("0");
    const [sizes, setSizes] = useState(mode !== "tree");
    const [style, setStyle] = useState("unicode");
    const [ignore, setIgnore] = useState("node_modules, .git");

    const filtered = useMemo(() => {
        const skip = ignore.split(/[,\s]+/).filter(Boolean);
        return items.filter((it) => !it.path.split("/").some((p) => skip.includes(p)));
    }, [items, ignore]);
    const tree = useMemo(() => (filtered.length ? folderTree(filtered, { sizes, style, maxDepth: Number(depth) || undefined }) : ""), [filtered, sizes, style, depth]);
    const stats = useMemo(() => (filtered.length ? folderSizes(filtered) : null), [filtered]);

    const pick = (list: FileList | null) => {
        const arr = Array.from(list ?? []);
        setItems(arr.map((f) => ({ path: (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name, size: f.size })));
        setRoot(((arr[0] as File & { webkitRelativePath?: string })?.webkitRelativePath ?? "").split("/")[0] ?? "");
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-dir`}>Choose a folder</Label>
                    <input id={`${id}-dir`} type="file" multiple className="block w-full text-sm" onChange={(e) => pick(e.target.files)} {...({ webkitdirectory: "", directory: "" } as Record<string, string>)} />
                    <p className="text-xs text-muted-foreground">Only names and sizes are read; file contents are never opened or uploaded.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                    <div className="space-y-1 sm:col-span-2">
                        <Label htmlFor={`${id}-ign`}>Skip folders named</Label>
                        <input id={`${id}-ign`} className="block w-full rounded-md border bg-background p-2 text-sm" value={ignore} onChange={(e) => setIgnore(e.target.value)} />
                    </div>
                    {mode === "tree" ? (
                        <>
                            <div className="space-y-1">
                                <Label htmlFor={`${id}-depth`}>Depth (0 = all)</Label>
                                <input id={`${id}-depth`} type="number" min={0} className="block w-full rounded-md border bg-background p-2 text-sm" value={depth} onChange={(e) => setDepth(e.target.value)} />
                            </div>
                            <div className="flex items-end gap-3 text-sm">
                                <label className="flex items-center gap-1">
                                    <input type="checkbox" checked={sizes} onChange={(e) => setSizes(e.target.checked)} /> Sizes
                                </label>
                                <select aria-label="Line style" className="rounded-md border bg-background p-1.5" value={style} onChange={(e) => setStyle(e.target.value)}>
                                    <option value="unicode">├── lines</option>
                                    <option value="ascii">|-- ASCII</option>
                                </select>
                            </div>
                        </>
                    ) : null}
                </div>
                {stats ? (
                    <p className="text-sm">
                        <strong>{root || "Folder"}</strong>: {filtered.length.toLocaleString("en-US")} files, {formatSize(stats.total)}, {stats.byFolder.length} folders, {stats.byExt.length} file types.
                    </p>
                ) : null}
                {mode === "tree" && tree ? (
                    <div className="space-y-2">
                        <pre className="max-h-[32rem] overflow-auto rounded-md border bg-muted/30 p-3 text-xs">{tree}</pre>
                        <div className="flex gap-2">
                            <Button type="button" onClick={() => void navigator.clipboard.writeText(tree)}>
                                Copy tree
                            </Button>
                            <Button type="button" variant="outline" onClick={() => downloadBytes(new TextEncoder().encode(tree), "folder-tree.txt", "text/plain")}>
                                Download .txt
                            </Button>
                        </div>
                    </div>
                ) : null}
                {mode !== "tree" && stats ? (
                    <div className="grid gap-6 lg:grid-cols-2">
                        <section>
                            <h2 className="mb-2 text-base font-semibold">{mode === "sizes" ? "Largest folders" : "File types"}</h2>
                            <ul className="space-y-2 text-sm">
                                {(mode === "sizes" ? stats.byFolder : stats.byExt).slice(0, 20).map(([k, s, n]) => (
                                    <li key={k}>
                                        <div className="flex justify-between gap-2">
                                            <span className="truncate">{mode === "sizes" ? k : `.${k}`}</span>
                                            <span className="shrink-0 tabular-nums">
                                                {formatSize(s)} · {n} files
                                            </span>
                                        </div>
                                        <Bar value={s} max={(mode === "sizes" ? stats.byFolder : stats.byExt)[0][1]} />
                                    </li>
                                ))}
                            </ul>
                        </section>
                        <section>
                            <h2 className="mb-2 text-base font-semibold">Largest files</h2>
                            <ul className="space-y-1 text-sm">
                                {stats.largest.slice(0, 20).map((f) => (
                                    <li key={f.path} className="flex justify-between gap-2">
                                        <span className="truncate">{f.path}</span>
                                        <span className="shrink-0 tabular-nums">{formatSize(f.size)}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                        {mode === "overview" ? (
                            <section className="lg:col-span-2">
                                <h2 className="mb-2 text-base font-semibold">Folders</h2>
                                <pre className="max-h-80 overflow-auto rounded-md border bg-muted/30 p-3 text-xs">{folderTree(filtered, { sizes: true, maxDepth: 2 })}</pre>
                            </section>
                        ) : null}
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
