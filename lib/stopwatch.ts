export function formatElapsed(elapsedMs: number): string {
    const totalMs = Math.max(0, Math.floor(elapsedMs));
    const hours = Math.floor(totalMs / 3_600_000);
    const minutes = Math.floor((totalMs % 3_600_000) / 60_000);
    const seconds = Math.floor((totalMs % 60_000) / 1_000);
    const ms = totalMs % 1_000;
    const pad = (num: number, digits = 2): string => String(num).padStart(digits, "0");
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms, 3)}`;
}

export class Stopwatch {
    private startTime: number = 0;
    private elapsedTime: number = 0;
    private active: boolean = false;
    private lapTimes: number[] = [];

    start(): void {
        if (this.active) return;
        this.active = true;
        this.startTime = performance.now();
    }

    stop(): number {
        if (!this.active) return this.elapsedTime;
        this.elapsedTime += performance.now() - this.startTime;
        this.active = false;
        return this.elapsedTime;
    }

    reset(): void {
        this.active = false;
        this.elapsedTime = 0;
        this.startTime = 0;
        this.lapTimes = [];
    }

    isRunning(): boolean {
        return this.active;
    }

    lap(): number {
        const elapsed = this.getElapsed();
        this.lapTimes = [...this.lapTimes, elapsed];
        return elapsed;
    }

    getLaps(): number[] {
        return [...this.lapTimes];
    }

    getElapsed(): number {
        if (this.active) {
            return this.elapsedTime + performance.now() - this.startTime;
        }
        return this.elapsedTime;
    }

    getFormatted(): string {
        return formatElapsed(this.getElapsed());
    }
}

/** Shared instance behind the catalog action API (`lib/tools/calc.ts`). The page UI owns its own instance. */
export const sharedStopwatch = new Stopwatch();

export function runStopwatchAction(fields: Record<string, string>, watch: Stopwatch = sharedStopwatch): string {
    const action = fields.action?.trim().toLowerCase();
    if (!action) return "Enter an action: start, stop, or reset";
    switch (action) {
        case "start":
            if (watch.isRunning()) return "Stopwatch is already running";
            watch.start();
            return "Stopwatch started";
        case "stop": {
            if (!watch.isRunning()) return "Stopwatch is already stopped";
            const elapsed = watch.stop();
            return `Stopped after ${(elapsed / 1_000).toFixed(2)}s`;
        }
        case "reset":
            watch.reset();
            return "Stopwatch reset";
        default:
            return "Enter a valid action: start, stop, or reset";
    }
}
