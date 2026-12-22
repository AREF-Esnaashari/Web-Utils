import { PosterizeImagePage } from "@/components/tools/posterize-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("posterize-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PosterizeImagePage />}>
            <ToolHelp path="/posterize-image" />
        </ToolPageShell>
    );
}
