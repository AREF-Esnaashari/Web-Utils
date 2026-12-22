import { XPostImagePage } from "@/components/tools/x-post-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-post-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<XPostImagePage />}>
            <ToolHelp path="/x-post-image" />
        </ToolPageShell>
    );
}
