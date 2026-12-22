import { WebpToJpgPage } from "@/components/tools/webp-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webp-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebpToJpgPage />}>
            <ToolHelp path="/webp-to-jpg" />
        </ToolPageShell>
    );
}
