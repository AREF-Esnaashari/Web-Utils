import { TiffToPngPage } from "@/components/tools/tiff-to-png";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("tiff-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TiffToPngPage />}>
            <ToolHelp path="/tiff-to-png" />
        </ToolPageShell>
    );
}
