import { ImageDimensionsPage } from "@/components/tools/image-dimensions";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dimensions");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageDimensionsPage />}>
            <ToolHelp path="/image-dimensions" />
        </ToolPageShell>
    );
}
