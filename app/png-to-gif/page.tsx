import { PngToGifPage } from "@/components/tools/png-to-gif";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-gif");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PngToGifPage />}>
            <ToolHelp path="/png-to-gif" />
        </ToolPageShell>
    );
}
