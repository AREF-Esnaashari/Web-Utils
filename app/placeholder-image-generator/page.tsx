import { PlaceholderImageGeneratorPage } from "@/components/tools/placeholder-image-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("placeholder-image-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PlaceholderImageGeneratorPage />}>
            <ToolHelp path="/placeholder-image-generator" />
        </ToolPageShell>
    );
}
