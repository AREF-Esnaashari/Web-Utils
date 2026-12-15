import { runCatalogTool } from "@/lib/catalog-ops";

export function audioInspector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("audio-inspector", { files, fields, text });
}

export function stereoMonoConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("stereo-mono-converter", { files, fields, text });
}

export function audioSpectrogram(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("audio-spectrogram", { files, fields, text });
}

export function audioWaveformImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("audio-waveform-image", { files, fields, text });
}

export function bpmDetector(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("bpm-detector", { files, fields, text });
}

export function dtmfToneGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("dtmf-tone-generator", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function gifFrameExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-frame-extractor", { files, fields, text });
}

export function loudnessMeter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("loudness-meter", { files, fields, text });
}

export function soundLevelMeter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sound-level-meter", { files, fields, text });
}

export function audioTagEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("audio-tag-editor", { files, fields, text });
}

export function metronome(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("metronome", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function speakerTest(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("speaker-test", { files, fields, text });
}

export function subtitleConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("subtitle-converter", { files, fields, text });
}

export function subtitleSyncShifter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("subtitle-sync-shifter", { files, fields, text });
}

export function tapTempo(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("tap-tempo", { files, fields, text });
}

export function textToSpeech(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("text-to-speech", { files, fields, text });
}

export function toneGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("tone-generator", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function videoFrameExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("video-frame-extractor", { files, fields, text });
}

export function videoMetadata(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("video-metadata", { files, fields, text });
}

export function videoThumbnailGrid(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("video-thumbnail-grid", { files, fields, text });
}

export function voiceRecorder(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("voice-recorder", { files, fields, text });
}

export function noiseGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("noise-generator", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function binauralBeats(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("binaural-beats", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function frequencySweep(fields: Record<string, string>): Promise<string> {
    return runCatalogTool("frequency-sweep", { files: [], fields, text: "" }).then((result) => result.text ?? "Done");
}

export function imagesToGif(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("images-to-gif", { files, fields, text });
}

