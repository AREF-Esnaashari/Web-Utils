import { ImageToTextPage } from "@/components/tools/image-to-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageToTextPage />}>
            <ToolHelp path="/image-to-text" />
        </ToolPageShell>
    );
}
