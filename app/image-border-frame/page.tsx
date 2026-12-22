import { ImageBorderFramePage } from "@/components/tools/image-border-frame";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-border-frame");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageBorderFramePage />}>
            <ToolHelp path="/image-border-frame" />
        </ToolPageShell>
    );
}
