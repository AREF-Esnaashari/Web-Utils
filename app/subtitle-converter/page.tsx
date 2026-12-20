import { SubtitleConverterPage } from "@/components/tools/subtitle-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subtitle-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SubtitleConverterPage />}>
            <ToolHelp path="/subtitle-converter" />
        </ToolPageShell>
    );
}
