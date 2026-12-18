import { expect, test } from "@playwright/test";

function createTestWavBuffer(seconds = 0.25, sampleRate = 44100): Buffer {
    const frames = Math.round(sampleRate * seconds);
    const dataSize = frames * 2;
    const buf = Buffer.alloc(44 + dataSize);
    buf.write("RIFF", 0);
    buf.writeUInt32LE(36 + dataSize, 4);
    buf.write("WAVE", 8);
    buf.write("fmt ", 12);
    buf.writeUInt32LE(16, 16);
    buf.writeUInt16LE(1, 20);
    buf.writeUInt16LE(1, 22);
    buf.writeUInt32LE(sampleRate, 24);
    buf.writeUInt32LE(sampleRate * 2, 28);
    buf.writeUInt16LE(2, 32);
    buf.writeUInt16LE(16, 34);
    buf.write("data", 36);
    buf.writeUInt32LE(dataSize, 40);
    for (let i = 0; i < frames; i += 1) {
        const sample = Math.round(Math.sin((2 * Math.PI * 440 * i) / sampleRate) * 16000);
        buf.writeInt16LE(sample, 44 + i * 2);
    }
    return buf;
}

test.describe("video to mp3", () => {
    test("validates bad uploads, converts audio to real MP3, shows preview player, and downloads .mp3", async ({
        page,
    }) => {
        await page.addInitScript(() => window.localStorage.setItem("cookie-consent", "declined"));
        await page.goto("/video-to-mp3");
        await expect(page.getByRole("heading", { name: "Video To MP3" })).toBeVisible();

        const fileInput = page.locator('input[type="file"]');

        await fileInput.setInputFiles({
            name: "empty.mp4",
            mimeType: "video/mp4",
            buffer: Buffer.alloc(0),
        });
        await expect(page.locator('p[role="alert"]')).toContainText(/empty/i);

        await page.getByRole("button", { name: "Start over", exact: true }).click();
        await fileInput.setInputFiles({
            name: "tone.wav",
            mimeType: "audio/wav",
            buffer: createTestWavBuffer(),
        });

        await expect(page.getByText("tone.wav")).toBeVisible();
        await page.getByLabel("Start time (seconds)", { exact: true }).fill("5");
        await page.getByLabel("End time (seconds)", { exact: true }).fill("2");
        await expect(page.locator('p[role="alert"]')).toContainText(/strictly after/i);

        await page.getByLabel("Start time (seconds)", { exact: true }).fill("");
        await page.getByLabel("End time (seconds)", { exact: true }).fill("");
        await expect(page.locator('p[role="alert"]')).toHaveCount(0);

        await page.getByRole("button", { name: "Convert to MP3", exact: true }).click();
        await expect(page.getByLabel("Converted MP3 audio preview")).toBeVisible({ timeout: 20_000 });
        await expect(page.getByText("tone.mp3", { exact: true })).toBeVisible();

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("link", { name: "Download tone.mp3" }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe("tone.mp3");
    });
});
