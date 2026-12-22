import { PngToWebpPage } from "@/components/tools/png-to-webp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-webp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PngToWebpPage />}>
            <ToolHelp path="/png-to-webp" />
        </ToolPageShell>
    );
}
