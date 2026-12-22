import { SplitImageInHalfPage } from "@/components/tools/split-image-in-half";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-image-in-half");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SplitImageInHalfPage />}>
            <ToolHelp path="/split-image-in-half" />
        </ToolPageShell>
    );
}
