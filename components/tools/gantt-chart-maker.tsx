"use client";

import { useId, useMemo, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { ganttSvg, parseGantt } from "@/lib/interactive-helpers";

const SAMPLE = "Research, 2025-03-03, 5, Plan\nDesign, 2025-03-10, 8, Plan\nBuild API, 2025-03-17, 12, Build\nBuild UI, 2025-03-20, 10, Build\nTesting, 2025-04-01, 6, Launch\nLaunch, 2025-04-09, 1, Launch";

export function GanttChartMakerPage() {
    const id = useId();
    const [text, setText] = useState(SAMPLE);
    const [title, setTitle] = useState("Project plan");
    const result = useMemo(() => {
        try {
            return { svg: ganttSvg(parseGantt(text), title), error: null };
        } catch (e) {
            return { svg: null, error: (e as Error).message };
        }
    }, [text, title]);

    const png = () => {
        if (!result.svg) return;
        const img = new Image();
        img.onload = () => {
            const c = document.createElement("canvas");
            c.width = img.width * 2;
            c.height = img.height * 2;
            const ctx = c.getContext("2d")!;
            ctx.scale(2, 2);
            ctx.drawImage(img, 0, 0);
            c.toBlob((b) => b && void b.arrayBuffer().then((buf) => downloadBytes(new Uint8Array(buf), "gantt-chart.png", "image/png")), "image/png");
        };
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`;
    };

    return (
        <ToolFrame name="Gantt Chart Maker" description="Type tasks with start dates and durations and get a Gantt chart as SVG or PNG.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-title`}>Title</Label>
                    <input id={`${id}-title`} className="block w-full rounded-md border bg-background p-2 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-1">
                    <Label htmlFor={`${id}-tasks`}>Tasks: name, start (YYYY-MM-DD), end date or days, optional group</Label>
                    <Textarea id={`${id}-tasks`} rows={8} className="font-mono text-sm" value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                {result.error ? <p className="text-sm text-destructive" role="alert">{result.error}</p> : null}
                {result.svg ? (
                    <>
                        <div className="overflow-x-auto rounded-md border bg-white">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`} alt="Gantt chart preview" className="max-w-none" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" onClick={() => downloadBytes(new TextEncoder().encode(result.svg!), "gantt-chart.svg", "image/svg+xml")}>
                                Download SVG
                            </Button>
                            <Button type="button" variant="outline" onClick={png}>
                                Download PNG
                            </Button>
                        </div>
                    </>
                ) : null}
            </div>
        </ToolFrame>
    );
}
