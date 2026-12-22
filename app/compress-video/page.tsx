import { CompressVideoPage } from "@/components/tools/compress-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CompressVideoPage />}>
            <ToolHelp path="/compress-video" />
        </ToolPageShell>
    );
}
