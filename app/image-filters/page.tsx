import { ImageFiltersPage } from "@/components/tools/image-filters";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-filters");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageFiltersPage />}>
            <ToolHelp path="/image-filters" />
        </ToolPageShell>
    );
}
