import { TransliteratorPage } from "@/components/tools/transliterator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("transliterator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TransliteratorPage />}>
            <ToolHelp path="/transliterator" />
        </ToolPageShell>
    );
}
