import { WebImageOptimizerPage } from "@/components/tools/web-image-optimizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("web-image-optimizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebImageOptimizerPage />}>
            <ToolHelp path="/web-image-optimizer" />
        </ToolPageShell>
    );
}
