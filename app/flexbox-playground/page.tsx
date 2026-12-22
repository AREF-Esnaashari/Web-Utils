import { FlexboxPlaygroundPage } from "@/components/tools/flexbox-playground";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("flexbox-playground");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FlexboxPlaygroundPage />}>
            <ToolHelp path="/flexbox-playground" />
        </ToolPageShell>
    );
}
