import { AddTextToImagePage } from "@/components/tools/add-text-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddTextToImagePage />}>
            <ToolHelp path="/add-text-to-image" />
        </ToolPageShell>
    );
}
