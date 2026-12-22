import { ImageRotatorPage } from "@/components/tools/image-rotator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-rotator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageRotatorPage />}>
            <ToolHelp path="/image-rotator" />
        </ToolPageShell>
    );
}
