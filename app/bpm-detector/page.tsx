import { BpmDetectorPage } from "@/components/tools/bpm-detector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bpm-detector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BpmDetectorPage />}>
            <ToolHelp path="/bpm-detector" />
        </ToolPageShell>
    );
}
