import { VolumeConverterPage } from "@/components/tools/volume-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("volume-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VolumeConverterPage />}>
            <ToolHelp path="/volume-converter" />
        </ToolPageShell>
    );
}
