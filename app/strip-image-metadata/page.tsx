import { StripImageMetadataPage } from "@/components/tools/strip-image-metadata";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-image-metadata");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StripImageMetadataPage />}>
            <ToolHelp path="/strip-image-metadata" />
        </ToolPageShell>
    );
}
