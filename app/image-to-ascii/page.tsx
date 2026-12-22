import { ImageToAsciiPage } from "@/components/tools/image-to-ascii";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-ascii");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageToAsciiPage />}>
            <ToolHelp path="/image-to-ascii" />
        </ToolPageShell>
    );
}
