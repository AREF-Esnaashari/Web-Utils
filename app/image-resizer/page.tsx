import { ImageResizerPage } from "@/components/tools/image-resizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-resizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageResizerPage />}>
            <ToolHelp path="/image-resizer" />
        </ToolPageShell>
    );
}
