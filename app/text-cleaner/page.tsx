import { TextCleanerPage } from "@/components/tools/text-cleaner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-cleaner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextCleanerPage />}>
            <ToolHelp path="/text-cleaner" />
        </ToolPageShell>
    );
}
