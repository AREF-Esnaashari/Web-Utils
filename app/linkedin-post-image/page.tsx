import { LinkedinPostImagePage } from "@/components/tools/linkedin-post-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linkedin-post-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LinkedinPostImagePage />}>
            <ToolHelp path="/linkedin-post-image" />
        </ToolPageShell>
    );
}
