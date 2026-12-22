import { CombinePdfAndImagesPage } from "@/components/tools/combine-pdf-and-images";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("combine-pdf-and-images");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CombinePdfAndImagesPage />}>
            <ToolHelp path="/combine-pdf-and-images" />
        </ToolPageShell>
    );
}
