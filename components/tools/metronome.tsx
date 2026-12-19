"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { metronome } from "@/lib/tools/audio";

export function MetronomePage() {
    return (
        <FormTool
            name="Metronome"
            description="Metronome works with audio or video in this browser."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => metronome(fields)}
        />
    );
}
