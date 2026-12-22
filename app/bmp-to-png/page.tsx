import { BmpToPngPage } from "@/components/tools/bmp-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bmp-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BmpToPngPage />}>
            <ToolHelp path="/bmp-to-png" />
        </ToolPageShell>
    );
}
