import { WebpToPngPage } from "@/components/tools/webp-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webp-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebpToPngPage />}>
            <ToolHelp path="/webp-to-png" />
        </ToolPageShell>
    );
}
