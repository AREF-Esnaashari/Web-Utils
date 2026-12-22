import { SignificantFiguresPage } from "@/components/tools/significant-figures";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("significant-figures");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SignificantFiguresPage />}>
            <ToolHelp path="/significant-figures" />
        </ToolPageShell>
    );
}
