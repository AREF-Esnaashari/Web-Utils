import { ThresholdImagePage } from "@/components/tools/threshold-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("threshold-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ThresholdImagePage />}>
            <ToolHelp path="/threshold-image" />
        </ToolPageShell>
    );
}
