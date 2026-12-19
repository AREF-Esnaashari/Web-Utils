import { ImageColorBlindnessPreviewPage } from "@/components/tools/image-color-blindness-preview";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("image-color-blindness-preview");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageColorBlindnessPreviewPage />}>
            <ToolHelp path="/image-color-blindness-preview" />
        </ToolPageShell>
    );
}
