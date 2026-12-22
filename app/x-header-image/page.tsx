import { XHeaderImagePage } from "@/components/tools/x-header-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-header-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<XHeaderImagePage />}>
            <ToolHelp path="/x-header-image" />
        </ToolPageShell>
    );
}
