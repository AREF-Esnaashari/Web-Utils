import { GrayscaleImagePage } from "@/components/tools/grayscale-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grayscale-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GrayscaleImagePage />}>
            <ToolHelp path="/grayscale-image" />
        </ToolPageShell>
    );
}
