import { JpgToPngPage } from "@/components/tools/jpg-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JpgToPngPage />}>
            <ToolHelp path="/jpg-to-png" />
        </ToolPageShell>
    );
}
