import { LineNumbersPage } from "@/components/tools/line-numbers";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-numbers");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LineNumbersPage />}>
            <ToolHelp path="/line-numbers" />
        </ToolPageShell>
    );
}
