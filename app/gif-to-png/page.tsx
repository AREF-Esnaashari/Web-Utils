import { GifToPngPage } from "@/components/tools/gif-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifToPngPage />}>
            <ToolHelp path="/gif-to-png" />
        </ToolPageShell>
    );
}
