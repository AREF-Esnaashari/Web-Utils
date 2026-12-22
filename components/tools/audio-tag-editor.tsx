"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "title",
        "label": "Title",
        "defaultValue": ""
    },
    {
        "id": "artist",
        "label": "Artist",
        "defaultValue": ""
    },
    {
        "id": "album",
        "label": "Album",
        "defaultValue": ""
    },
    {
        "id": "albumArtist",
        "label": "Album artist",
        "defaultValue": ""
    },
    {
        "id": "year",
        "label": "Year",
        "defaultValue": ""
    },
    {
        "id": "track",
        "label": "Track (e.g. 3/12)",
        "defaultValue": ""
    },
    {
        "id": "genre",
        "label": "Genre",
        "defaultValue": ""
    },
    {
        "id": "composer",
        "label": "Composer",
        "defaultValue": ""
    },
    {
        "id": "comment",
        "label": "Comment",
        "defaultValue": ""
    },
    {
        "id": "keep",
        "label": "Blank fields",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Keep existing value"
            },
            {
                "value": "no",
                "label": "Clear"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { editAudioTags } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return editAudioTags(inputs, fields);
}

export function AudioTagEditorPage() {
    return <FileTool name="Audio Tag Editor" description="Edit MP3 ID3 tags: title, artist, album, year, track, genre and cover art." accept=".mp3,audio/mpeg,image/jpeg,image/png" multiple={true} fields={FIELDS} runTool={runTool} />;
}
