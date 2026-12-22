import { Base64ToImagePage } from "@/components/tools/base64-to-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base64-to-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Base64ToImagePage />}>
            <ToolHelp path="/base64-to-image" />
        </ToolPageShell>
    );
}
