import { SlugGeneratorPage } from "@/components/tools/slug-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("slug-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SlugGeneratorPage />}>
            <ToolHelp path="/slug-generator" />
        </ToolPageShell>
    );
}
