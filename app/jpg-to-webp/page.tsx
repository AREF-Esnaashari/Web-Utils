import { JpgToWebpPage } from "@/components/tools/jpg-to-webp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-webp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JpgToWebpPage />}>
            <ToolHelp path="/jpg-to-webp" />
        </ToolPageShell>
    );
}
