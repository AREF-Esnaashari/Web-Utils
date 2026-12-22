import { AvifToPngPage } from "@/components/tools/avif-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("avif-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AvifToPngPage />}>
            <ToolHelp path="/avif-to-png" />
        </ToolPageShell>
    );
}
