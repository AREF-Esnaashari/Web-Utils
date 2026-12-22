import { ImageFlipperPage } from "@/components/tools/image-flipper";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-flipper");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageFlipperPage />}>
            <ToolHelp path="/image-flipper" />
        </ToolPageShell>
    );
}
