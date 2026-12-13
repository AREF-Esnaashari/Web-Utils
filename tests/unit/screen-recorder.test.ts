import { describe, expect, it } from "vitest";
import { ScreenRecorderPage } from "@/components/tools/screen-recorder";
import {
    MAX_RECORDING_MS,
    SCREEN_RECORDER_MIME_CANDIDATES,
    clampRecordingDurationMs,
    describeRecordingError,
    extensionForMimeType,
    formatBytes,
    pickSupportedMimeType,
    recordingFileName,
    remainingRecordingMs,
} from "@/lib/screen-recorder";

describe("ScreenRecorderPage", () => {
    it("can be imported and rendered as a component", () => {
        expect(typeof ScreenRecorderPage).toBe("function");
    });

    it("has correct display name", () => {
        expect(ScreenRecorderPage.name).toBe("ScreenRecorderPage");
    });
});

describe("pickSupportedMimeType", () => {
    it("returns the first supported candidate in preference order", () => {
        expect(pickSupportedMimeType((mt) => mt === SCREEN_RECORDER_MIME_CANDIDATES[1])).toBe(
            SCREEN_RECORDER_MIME_CANDIDATES[1],
        );
        expect(pickSupportedMimeType(() => true)).toBe(SCREEN_RECORDER_MIME_CANDIDATES[0]);
    });

    it("falls back to the first candidate when nothing is supported", () => {
        expect(pickSupportedMimeType(() => false)).toBe(SCREEN_RECORDER_MIME_CANDIDATES[0]);
    });

    it("treats a throwing probe as unsupported for that candidate", () => {
        expect(
            pickSupportedMimeType((mt) => {
                if (mt === SCREEN_RECORDER_MIME_CANDIDATES[0]) throw new Error("boom");
                return true;
            }),
        ).toBe(SCREEN_RECORDER_MIME_CANDIDATES[1]);
    });
});

describe("extensionForMimeType / recordingFileName", () => {
    it("maps MIME types (ignoring codecs) to extensions", () => {
        expect(extensionForMimeType("video/webm;codecs=vp9,opus")).toBe("webm");
        expect(extensionForMimeType("Video/MP4")).toBe("mp4");
        expect(extensionForMimeType("video/quicktime")).toBe("mov");
        expect(extensionForMimeType("video/x-matroska")).toBe("mkv");
        expect(extensionForMimeType("")).toBe("webm");
        expect(extensionForMimeType("application/octet-stream")).toBe("webm");
    });

    it("names downloads deterministically", () => {
        expect(recordingFileName("video/webm;codecs=vp8,opus")).toBe("screen-recording.webm");
        expect(recordingFileName("video/webm", new Date(Date.UTC(2026, 11, 13, 9, 9, 30)))).toBe(
            "screen-recording-20261213-090930.webm",
        );
        expect(recordingFileName("video/mp4", new Date("not a date"))).toBe("screen-recording.mp4");
    });
});

describe("clampRecordingDurationMs / remainingRecordingMs", () => {
    it("caps at the maximum and defaults invalid input to it", () => {
        expect(clampRecordingDurationMs()).toBe(MAX_RECORDING_MS);
        expect(clampRecordingDurationMs(120_000)).toBe(MAX_RECORDING_MS);
        expect(clampRecordingDurationMs(0)).toBe(MAX_RECORDING_MS);
        expect(clampRecordingDurationMs(-5)).toBe(MAX_RECORDING_MS);
        expect(clampRecordingDurationMs(Number.NaN)).toBe(MAX_RECORDING_MS);
        expect(clampRecordingDurationMs(1500.6)).toBe(1501);
        expect(clampRecordingDurationMs(30_000)).toBe(30_000);
    });

    it("counts down and never goes negative", () => {
        expect(remainingRecordingMs(1_000, 11_000)).toBe(50_000);
        expect(remainingRecordingMs(1_000, 61_000)).toBe(0);
        expect(remainingRecordingMs(1_000, 1_000)).toBe(MAX_RECORDING_MS);
        expect(remainingRecordingMs(1_000, 500)).toBe(MAX_RECORDING_MS);
        expect(remainingRecordingMs(0, 5_000, 10_000)).toBe(5_000);
    });
});

describe("describeRecordingError", () => {
    it("tells the user what to do next for permission failures", () => {
        const denied = new Error("Permission denied");
        denied.name = "NotAllowedError";
        expect(describeRecordingError(denied)).toEqual({
            title: "Permission denied",
            description: "Could not access your screen. Please allow screen sharing and try again.",
        });
        expect(describeRecordingError({ name: "PermissionDeniedError" }).title).toBe("Permission denied");
    });

    it("handles unsupported, unreadable and unknown errors", () => {
        expect(describeRecordingError({ name: "NotSupportedError" }).title).toBe("Unsupported");
        expect(describeRecordingError({ name: "NotReadableError" }).title).toBe("Screen could not be read");
        expect(describeRecordingError(new Error("disk full"))).toEqual({
            title: "Recording failed",
            description: "disk full",
        });
        expect(describeRecordingError(undefined).description).toMatch(/try again/i);
        expect(describeRecordingError("nope").description).toBe("nope");
    });
});

describe("formatBytes", () => {
    it("formats sizes the recording preview can show", () => {
        expect(formatBytes(0)).toBe("0 B");
        expect(formatBytes(-1)).toBe("0 B");
        expect(formatBytes(512)).toBe("512 B");
        expect(formatBytes(1024)).toBe("1 KB");
        expect(formatBytes(1536)).toBe("1.5 KB");
        expect(formatBytes(2 * 1024 * 1024)).toBe("2 MB");
    });
});
