import { AddCaptionToImagePage } from "@/components/tools/add-caption-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-caption-to-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddCaptionToImagePage />}>
            <ToolHelp path="/add-caption-to-image" />
        </ToolPageShell>
    );
}
