import { describe, expect, it } from "vitest";
import {
    analyzeAudioSamples,
    buildAudioTrackConstraints,
    buildMediaFilename,
    buildVideoTrackConstraints,
    describeMediaError,
    extensionForMediaMime,
    formatDurationMs,
    normalizeMediaDevices,
    pickSupportedMime,
} from "@/lib/media-devices";
import {
    formatAspectRatio,
    formatMicCameraReport,
    summarizeAudioTrack,
    summarizeVideoTrack,
} from "@/lib/mic-camera-test";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { isThinCatalogPath } from "@/lib/catalog";

describe("media devices & mic-camera-test helpers", () => {
    it("lists every camera, microphone, and speaker name with deduplication and permission fallbacks", () => {
        const prePerm = normalizeMediaDevices([
            { kind: "videoinput", deviceId: "cam-1", groupId: "g1", label: "" },
            { kind: "audioinput", deviceId: "mic-1", groupId: "g1", label: "" },
        ]);
        expect(prePerm.labelsUnlocked).toBe(false);
        expect(prePerm.cameras[0].label).toContain("Camera 1");
        expect(prePerm.microphones[0].label).toContain("Microphone 1");

        const unlocked = normalizeMediaDevices([
            { kind: "videoinput", deviceId: "cam-1", groupId: "g1", label: "Logitech C920 HD Pro" },
            { kind: "videoinput", deviceId: "cam-1", groupId: "g1", label: "Duplicate" },
            { kind: "videoinput", deviceId: "cam-2", groupId: "g2", label: "Integrated FaceTime HD Camera" },
            { kind: "audioinput", deviceId: "mic-1", groupId: "g3", label: "Blue Yeti Stereo Microphone" },
            { kind: "audiooutput", deviceId: "spk-1", groupId: "g3", label: "MacBook Pro Speakers" },
        ]);
        expect(unlocked.labelsUnlocked).toBe(true);
        expect(unlocked.cameras).toHaveLength(2);
        expect(unlocked.cameras.map((c) => c.label)).toEqual([
            "Logitech C920 HD Pro",
            "Integrated FaceTime HD Camera",
        ]);
        expect(unlocked.microphones[0].label).toBe("Blue Yeti Stereo Microphone");
        expect(unlocked.speakers[0].label).toBe("MacBook Pro Speakers");
    });

    it("builds video and audio constraints accurately", () => {
        expect(buildVideoTrackConstraints({ deviceId: "cam-2", preset: "1080p" })).toEqual({
            deviceId: { exact: "cam-2" },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
        });
        expect(buildVideoTrackConstraints({ facingMode: "environment", preset: "auto" })).toEqual({
            facingMode: { ideal: "environment" },
        });
        expect(
            buildAudioTrackConstraints({
                deviceId: "mic-1",
                echoCancellation: true,
                noiseSuppression: false,
                autoGainControl: true,
            }),
        ).toEqual({
            deviceId: { exact: "mic-1" },
            echoCancellation: true,
            noiseSuppression: false,
            autoGainControl: true,
        });
    });

    it("analyzes silence, speech, and clipping audio buffers accurately", () => {
        const silent = analyzeAudioSamples(new Float32Array(256));
        expect(silent.decibels).toBe(-60);
        expect(silent.percent).toBe(0);
        expect(silent.active).toBe(false);
        expect(silent.clipping).toBe(false);

        const speech = analyzeAudioSamples([0.2, -0.2, 0.25, -0.25]);
        expect(speech.active).toBe(true);
        expect(speech.clipping).toBe(false);
        expect(speech.decibels).toBeGreaterThan(-20);
        expect(speech.percent).toBeGreaterThan(60);

        const clipped = analyzeAudioSamples([0.99, -1.0, 0.5]);
        expect(clipped.clipping).toBe(true);
    });

    it("summarizes video and audio track settings and formats diagnostic reports", () => {
        expect(formatAspectRatio(1920, 1080)).toBe("16:9");
        expect(formatAspectRatio(640, 480)).toBe("4:3");
        expect(formatAspectRatio(null, 480)).toBe("Unknown");

        const video = summarizeVideoTrack(
            { width: 1280, height: 720, frameRate: 30, facingMode: "user", deviceId: "cam-1" },
            "Logitech Brio",
        );
        expect(video.resolution).toBe("1280 × 720");
        expect(video.aspectRatio).toBe("16:9");
        expect(video.frameRate).toBe(30);

        const audio = summarizeAudioTrack(
            {
                sampleRate: 48000,
                channelCount: 2,
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: false,
            },
            "Rode NT-USB",
        );
        expect(audio.channelsLabel).toBe("Stereo (2 ch)");
        expect(audio.sampleRate).toBe(48000);

        const inventory = normalizeMediaDevices([
            { kind: "videoinput", deviceId: "cam-1", label: "Logitech Brio" },
            { kind: "audioinput", deviceId: "mic-1", label: "Rode NT-USB" },
        ]);
        const report = formatMicCameraReport({
            inventory,
            video,
            audio,
            meter: analyzeAudioSamples([0.15, -0.15]),
            peakHoldDb: -14.5,
        });
        expect(report).toContain("Logitech Brio");
        expect(report).toContain("Rode NT-USB");
        expect(report).toContain("1280 × 720 (16:9)");
        expect(report).toContain("48000 Hz");
    });

    it("describes browser media errors, MIME types, durations, and filenames cleanly", () => {
        expect(describeMediaError({ name: "NotAllowedError" }, "camera").title).toBe("Permission denied");
        expect(describeMediaError({ name: "NotFoundError" }, "microphone").title).toBe("No microphone found");
        expect(describeMediaError({ name: "NotReadableError" }, "camera").title).toBe("Camera is busy");
        expect(describeMediaError({ name: "OverconstrainedError" }, "camera").title).toBe(
            "Requested setting unsupported",
        );
        expect(describeMediaError({ name: "SecurityError" }).title).toBe("Secure context required");

        expect(
            pickSupportedMime(["audio/webm;codecs=opus", "audio/mp4"], (m) => m === "audio/mp4"),
        ).toBe("audio/mp4");
        expect(
            pickSupportedMime(["audio/webm;codecs=opus", "audio/mp4"], () => false),
        ).toBe("");
        expect(extensionForMediaMime("video/webm;codecs=vp9,opus")).toBe("webm");
        expect(extensionForMediaMime("audio/ogg;codecs=opus")).toBe("ogg");
        expect(formatDurationMs(65_000)).toBe("01:05");
        expect(
            buildMediaFilename("voice-recording", "webm", new Date("2026-12-21T08:05:09Z")),
        ).toBe("voice-recording-20261221-080509.webm");

        expect(IMPLEMENTED_CATALOG_SLUGS.has("mic-camera-test")).toBe(true);
        expect(isThinCatalogPath("/mic-camera-test")).toBe(false);
    });
});
