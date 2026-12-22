import { AddLogoToImagePage } from "@/components/tools/add-logo-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-logo-to-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddLogoToImagePage />}>
            <ToolHelp path="/add-logo-to-image" />
        </ToolPageShell>
    );
}
