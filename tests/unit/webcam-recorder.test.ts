import { describe, expect, it } from "vitest";
import {
    buildWebcamRecorderOptions,
    getVideoBitrate,
    webcamRecordingFilename,
} from "@/lib/webcam-recorder";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { isThinCatalogPath } from "@/lib/catalog";

describe("webcam-recorder helpers", () => {
    it("builds MediaRecorder options with or without explicit MIME type", () => {
        expect(getVideoBitrate("compact")).toBe(1_000_000);
        expect(getVideoBitrate("standard")).toBe(2_500_000);
        expect(getVideoBitrate("high")).toBe(5_000_000);

        expect(buildWebcamRecorderOptions("video/webm;codecs=vp9,opus", "high")).toEqual({
            mimeType: "video/webm;codecs=vp9,opus",
            videoBitsPerSecond: 5_000_000,
        });
        expect(buildWebcamRecorderOptions("", "compact")).toEqual({
            videoBitsPerSecond: 1_000_000,
        });
    });

    it("formats timestamped recording filenames and registers the tool", () => {
        expect(
            webcamRecordingFilename("video/webm;codecs=vp9,opus", new Date("2026-12-21T11:22:33Z")),
        ).toBe("webcam-recording-20261221-112233.webm");
        expect(
            webcamRecordingFilename("video/mp4", new Date("2026-12-21T11:22:33Z")),
        ).toBe("webcam-recording-20261221-112233.mp4");
        expect(webcamRecordingFilename("video/webm")).toBe("webcam-recording.webm");

        expect(IMPLEMENTED_CATALOG_SLUGS.has("webcam-recorder")).toBe(true);
        expect(isThinCatalogPath("/webcam-recorder")).toBe(false);
    });
});
