"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { binauralBeats } from "@/lib/tools/audio";

export function BinauralBeatsPage() {
    return (
        <FormTool
            name="Binaural Beats"
            description="Binaural Beats works with audio or video in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => binauralBeats(fields)}
        />
    );
}
