import { Tool8dAudioConverterPage } from "@/components/tools/8d-audio-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("8d-audio-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Tool8dAudioConverterPage />}>
            <ToolHelp path="/8d-audio-converter" />
        </ToolPageShell>
    );
}
