import { ImageSplitterPage } from "@/components/tools/image-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageSplitterPage />}>
            <ToolHelp path="/image-splitter" />
        </ToolPageShell>
    );
}
