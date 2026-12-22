import { BatchImageConverterPage } from "@/components/tools/batch-image-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageConverterPage />}>
            <ToolHelp path="/batch-image-converter" />
        </ToolPageShell>
    );
}
