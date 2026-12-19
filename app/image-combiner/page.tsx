import { ImageCombinerPage } from "@/components/tools/image-combiner";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("image-combiner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageCombinerPage />}>
            <ToolHelp path="/image-combiner" />
        </ToolPageShell>
    );
}
