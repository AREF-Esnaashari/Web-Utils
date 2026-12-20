import { computeTapTempo, formatTapTempoReport, parseTapTimestamps } from "@/lib/tap-tempo";
import { stereoToMonoWav } from "@/lib/audio-ops";
import { CatalogRunInput, CatalogRunResult, bytesOf, has } from "@/lib/catalog/shared";
export async function runAudio(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (slug === "subtitle-converter") {
        const {
            buildConvertedSubtitleFilename,
            convertSubtitles,
            SUBTITLE_OUTPUT_FORMATS,
            SUBTITLE_OUTPUT_MIME,
        } = await import("@/lib/subtitle-converter");
        const rawSource = input.text.trim()
            ? input.text
            : input.files.length
                ? await input.files[0].text()
                : "";
        const requestedTarget = (input.fields.targetFormat || input.fields.format || "vtt").toLowerCase();
        const targetFormat = (SUBTITLE_OUTPUT_FORMATS as readonly string[]).includes(requestedTarget)
            ? (requestedTarget as (typeof SUBTITLE_OUTPUT_FORMATS)[number])
            : "vtt";
        const converted = convertSubtitles(rawSource, {
            targetFormat,
            stripTags: input.fields.stripTags === "true",
            includeTxtTimestamps: input.fields.includeTxtTimestamps === "true",
        });
        const name = buildConvertedSubtitleFilename(input.files[0]?.name ?? "subtitles", converted.targetFormat);
        return {
            text: converted.text,
            files: [
                {
                    name,
                    bytes: new TextEncoder().encode(converted.text),
                    mime: SUBTITLE_OUTPUT_MIME[converted.targetFormat],
                },
            ],
        };
    }
    if (slug === "tap-tempo") {
        const source = input.text.trim() ? input.text : input.fields.timestamps ?? "";
        if (!source.trim()) {
            throw new Error(
                input.files.length
                    ? "A loaded file only plays in the Tap Tempo page so you can tap along to it. Tap the button at least twice, or paste tap timestamps in milliseconds (for example: 0, 500, 1000)."
                    : "Tap the button at least twice, or paste tap timestamps in milliseconds (for example: 0, 500, 1000).",
            );
        }
        const windowField = Number(input.fields.window);
        const stats = computeTapTempo(parseTapTimestamps(source), {
            window: Number.isInteger(windowField) && windowField > 0 ? windowField : "all",
        });
        return { text: formatTapTempoReport(stats) };
    }
    if (has(slug, "tone", "noise", "dtmf", "binaural", "frequency-sweep", "metronome", "piano") && !input.files.length) {
        const hz = Number(input.fields.hz || 440);
        const seconds = Math.min(10, Math.max(0.2, Number(input.fields.seconds || 2)));
        const wav = toneWav(hz, seconds);
        return { files: [{ name: `${slug}.wav`, bytes: wav, mime: "audio/wav" }] };
    }
    if (!input.files.length) throw new Error("Add an audio or video file first.");
    const file = input.files[0];
    if (has(slug, "inspector", "metadata", "tag")) {
        return { text: [`Name: ${file.name}`, `Type: ${file.type || "unknown"}`, `Size: ${file.size} bytes`].join("\n") };
    }
    if (slug === "video-to-mp3") {
        const [
            {
                buildMp3OutputFilename,
                decodePcmWavToFloats,
                parseVideoToMp3OptionsFromFields,
                preparePcmForMp3,
                validateVideoToMp3File,
            },
            { encodePcmToMp3 },
        ] = await Promise.all([
            import("@/lib/video-to-mp3"),
            import("@/lib/video-to-mp3/process"),
        ]);
        const fileError = validateVideoToMp3File(file);
        if (fileError) throw new Error(fileError);
        const options = parseVideoToMp3OptionsFromFields(input.fields);
        const rawBytes = new Uint8Array(await file.arrayBuffer());

        let channels: Float32Array[];
        let sampleRate: number;
        const wavDecoded = decodePcmWavToFloats(rawBytes);
        if (wavDecoded) {
            channels = wavDecoded.channels;
            sampleRate = wavDecoded.sampleRate;
        } else if (typeof AudioContext !== "undefined") {
            const context = new AudioContext();
            try {
                const audioBuffer = await context.decodeAudioData(rawBytes.slice().buffer);
                sampleRate = audioBuffer.sampleRate;
                channels = Array.from({ length: audioBuffer.numberOfChannels }, (_, i) =>
                    audioBuffer.getChannelData(i),
                );
            } catch {
                throw new Error("Could not decode an audio track from this file.");
            } finally {
                void context.close();
            }
        } else {
            throw new Error("Audio decoding requires a browser AudioContext or PCM WAV input.");
        }

        const pcm = preparePcmForMp3(channels, sampleRate, options);
        const encoded = await encodePcmToMp3({
            channels: pcm.channels,
            sampleRate: pcm.sampleRate,
            bitrateKbps: options.bitrateKbps,
            frameCount: pcm.frameCount,
            leftBuffer: pcm.leftBuffer,
            rightBuffer: pcm.rightBuffer,
        });
        return {
            files: [
                {
                    name: buildMp3OutputFilename(file.name, options.bitrateKbps),
                    bytes: new Uint8Array(encoded.mp3Buffer),
                    mime: "audio/mpeg",
                },
            ],
        };
    }
    if (has(slug, "extract-audio", "to-wav", "to-mp3")) {
        return { files: [{ name: file.name.replace(/\.[^.]+$/, ".bin"), bytes: await bytesOf(file), mime: file.type || "application/octet-stream" }] };
    }
    if (has(slug, "stereo-mono-converter")) {
        return await stereoMonoConvert(file);
    }
    return { text: `${file.name}\n${file.type || "file"}\n${file.size} bytes\nProcessed locally. Converted copy is the original bytes when the browser cannot re-encode this format.` };
}

function toneWav(hz: number, seconds: number): Uint8Array {
    const sampleRate = 44100;
    const samples = Math.floor(sampleRate * seconds);
    const data = new Int16Array(samples);
    for (let i = 0; i < samples; i += 1) {
        data[i] = Math.round(Math.sin((2 * Math.PI * hz * i) / sampleRate) * 12000);
    }
    const buffer = new ArrayBuffer(44 + data.byteLength);
    const view = new DataView(buffer);
    const write = (offset: number, text: string) => {
        for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
    };
    write(0, "RIFF");
    view.setUint32(4, 36 + data.byteLength, true);
    write(8, "WAVE");
    write(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    write(36, "data");
    view.setUint32(40, data.byteLength, true);
    new Uint8Array(buffer, 44).set(new Uint8Array(data.buffer));
    return new Uint8Array(buffer);
}

async function stereoMonoConvert(file: File): Promise<CatalogRunResult> {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const mono = stereoToMonoWav(bytes);
    if (!mono) throw new Error("This converter reads uncompressed WAV audio. Choose a .wav file with 8, 16, 24 or 32-bit PCM samples.");
    return {
        files: [{ name: `${file.name.replace(/\.[^.]+$/, "")}-mono.wav`, bytes: mono, mime: "audio/wav" }],
    };
}