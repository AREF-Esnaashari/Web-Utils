import { ImageComparePage } from "@/components/tools/image-compare";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-compare");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageComparePage />}>
            <ToolHelp path="/image-compare" />
        </ToolPageShell>
    );
}
