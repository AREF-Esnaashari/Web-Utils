import { describe, expect, it } from "vitest";
import { formatTimecode, parseTimecode, placeText, planFrame, planTime, sampleTimes, targetBitrate, volumeGain } from "@/lib/video/edit";
import { containerInfo } from "@/lib/video/frames";

describe("frame planning", () => {
    it("keeps the original size by default", () => {
        expect(planFrame(1920, 1080, {})).toMatchObject({ width: 1920, height: 1080, sx: 0, sy: 0, sw: 1920, sh: 1080, turns: 0 });
    });
    it("crops to a ratio and by edges", () => {
        expect(planFrame(1920, 1080, { ratio: "1:1" })).toMatchObject({ width: 1080, height: 1080, sx: 420 });
        expect(planFrame(1920, 1080, { ratio: "9:16", position: "start" })).toMatchObject({ sx: 0, width: 608 });
        expect(planFrame(1000, 1000, { cropLeft: 10, cropRight: 10 })).toMatchObject({ width: 800, sx: 100 });
        expect(() => planFrame(100, 100, { cropLeft: 50, cropRight: 50 })).toThrow();
    });
    it("rotates, flips and resizes", () => {
        expect(planFrame(1920, 1080, { rotate: 90 })).toMatchObject({ width: 1080, height: 1920, turns: 1 });
        expect(planFrame(1920, 1080, { rotate: -90, flipX: true })).toMatchObject({ turns: 3, flipX: true });
        expect(planFrame(1920, 1080, { size: "1280" })).toMatchObject({ width: 1280, height: 720 });
        expect(planFrame(640, 360, { size: "1280" })).toMatchObject({ width: 640, height: 360 });
        expect(planFrame(1919, 1079, {})).toMatchObject({ width: 1920, height: 1080 });
        expect(() => planFrame(0, 0, {})).toThrow();
    });
});

describe("time planning", () => {
    it("trims, speeds up and loops", () => {
        expect(planTime(60, { start: 10, end: 20 })).toMatchObject({ start: 10, end: 20, rate: 1, duration: 10 });
        expect(planTime(60, { speed: 200 }).duration).toBe(30);
        expect(planTime(10, { loops: 3 }).duration).toBe(30);
        expect(() => planTime(10, { start: 5, end: 5 })).toThrow();
        expect(planTime(10, { end: 99 }).end).toBe(10);
    });
    it("parses and formats timecodes", () => {
        expect(parseTimecode("1:23.5")).toBe(83.5);
        expect(parseTimecode("01:02:03")).toBe(3723);
        expect(parseTimecode("")).toBe(0);
        expect(() => parseTimecode("abc")).toThrow();
        expect(formatTimecode(83.5)).toBe("1:23.50");
        expect(formatTimecode(3723)).toBe("1:02:03.00");
    });
    it("samples evenly", () => {
        expect(sampleTimes(10, 5)).toEqual([1, 3, 5, 7, 9]);
    });
});

describe("audio and bitrate", () => {
    it("converts volume and bitrate", () => {
        expect(volumeGain({ volume: 6 })).toBeCloseTo(1.995, 3);
        expect(volumeGain({ volume: 100 })).toBeCloseTo(10 ** (24 / 20));
        expect(targetBitrate({ targetMb: 10 }, { width: 1280, height: 720 }, 80)).toBe(Math.round(((10 * 8 * 1048576) / 80) * 0.92 - 128000));
        expect(targetBitrate({ quality: "small" }, { width: 1280, height: 720 }, 10)).toBe(Math.round(1280 * 720 * 30 * 0.03));
    });
    it("places text", () => {
        expect(placeText(1000, 500, { textPosition: "top", fontSize: 10 })).toMatchObject({ x: 500, y: 25, baseline: "top", fontPx: 50 });
        expect(placeText(1000, 500, {}).baseline).toBe("bottom");
    });
});

describe("container info", () => {
    it("reads MP4 brands and box order", () => {
        const box = (type: string, body: number[] = []) => {
            const size = 8 + body.length;
            return [size >> 24, (size >> 16) & 255, (size >> 8) & 255, size & 255, ...[...type].map((c) => c.charCodeAt(0)), ...body];
        };
        const mp4 = new Uint8Array([...box("ftyp", [...[..."isom"].map((c) => c.charCodeAt(0)), 0, 0, 2, 0]), ...box("moov", [...[..."avc1mp4a"].map((c) => c.charCodeAt(0))]), ...box("mdat", [1, 2])]);
        const info = containerInfo(mp4).join("\n");
        expect(info).toContain("brand isom");
        expect(info).toContain("Fast start (moov before mdat): yes");
        expect(info).toContain("Codecs found: avc1, mp4a");
        expect(containerInfo(new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, ...new TextEncoder().encode("webm V_VP9 A_OPUS")]))).toEqual(["Container: WebM", "Codecs found: V_VP9, A_OPUS"]);
    });
});
