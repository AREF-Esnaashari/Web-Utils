import { TitleCasePage } from "@/components/tools/title-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("title-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TitleCasePage />}>
            <ToolHelp path="/title-case" />
        </ToolPageShell>
    );
}
