import { AddBackgroundToImagePage } from "@/components/tools/add-background-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-background-to-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddBackgroundToImagePage />}>
            <ToolHelp path="/add-background-to-image" />
        </ToolPageShell>
    );
}
