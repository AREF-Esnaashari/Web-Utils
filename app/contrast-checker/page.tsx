import { ContrastCheckerPage } from "@/components/tools/contrast-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contrast-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ContrastCheckerPage />}>
            <ToolHelp path="/contrast-checker" />
        </ToolPageShell>
    );
}
