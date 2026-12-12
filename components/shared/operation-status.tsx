"use client";

import { Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export type OperationPhase = "idle" | "queued" | "loading" | "processing" | "completed" | "cancelled" | "failed";

export interface OperationStatusProps {
    phase: OperationPhase;
    /** Normalized 0–1. Omit when the value is not meaningful. */
    progress?: number;
    message?: string;
    elapsedMs?: number;
    /** Only pass when the remaining time is estimated from a stable rate. */
    etaMs?: number;
    error?: string;
    onCancel?: () => void;
    onRetry?: () => void;
    className?: string;
}

function formatDuration(ms: number): string {
    const seconds = Math.max(0, Math.round(ms / 1000));
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${minutes}m ${rest}s`;
}

const PHASE_LABEL: Record<Exclude<OperationPhase, "idle">, string> = {
    queued: "Queued",
    loading: "Loading",
    processing: "Processing",
    completed: "Done",
    cancelled: "Cancelled",
    failed: "Failed",
};

export function OperationStatus({
    phase,
    progress,
    message,
    elapsedMs,
    etaMs,
    error,
    onCancel,
    onRetry,
    className,
}: OperationStatusProps) {
    if (phase === "idle") return null;

    const showProgress = typeof progress === "number" && Number.isFinite(progress);
    const percent = showProgress ? Math.round(Math.min(1, Math.max(0, progress)) * 100) : null;
    const busy = phase === "queued" || phase === "loading" || phase === "processing";

    return (
        <div
            role="status"
            aria-live="polite"
            aria-busy={busy}
            className={cn("space-y-2 rounded-lg border bg-muted/20 px-3 py-2", className)}
        >
            <div className="flex items-center gap-2 text-xs">
                {busy && <Loader2 className="size-3.5 shrink-0 animate-spin text-muted-foreground" />}
                <span className="font-bold uppercase tracking-widest text-muted-foreground">{PHASE_LABEL[phase]}</span>
                {percent !== null && (
                    <span className="ml-auto font-mono tabular-nums text-muted-foreground">{percent}%</span>
                )}
                {onCancel && busy && (
                    <Button variant="ghost" size="icon-sm" className={percent === null ? "ml-auto" : ""} onClick={onCancel} title="Cancel">
                        <X className="size-3.5" />
                        <span className="sr-only">Cancel</span>
                    </Button>
                )}
            </div>
            {showProgress && <Progress value={percent ?? 0} className="h-1.5" />}
            {(message || error) && (
                <p className={cn("text-[11px] leading-snug", phase === "failed" ? "text-destructive" : "text-muted-foreground")}>
                    {error ?? message}
                </p>
            )}
            {(typeof elapsedMs === "number" || typeof etaMs === "number") && (
                <p className="text-[10px] tabular-nums text-muted-foreground">
                    {typeof elapsedMs === "number" && <span>Elapsed {formatDuration(elapsedMs)}</span>}
                    {typeof elapsedMs === "number" && typeof etaMs === "number" && <span> · </span>}
                    {typeof etaMs === "number" && <span>About {formatDuration(etaMs)} left</span>}
                </p>
            )}
            {phase === "failed" && onRetry && (
                <Button size="sm" variant="outline" className="h-7 text-[11px]" onClick={onRetry}>
                    Retry
                </Button>
            )}
        </div>
    );
}
