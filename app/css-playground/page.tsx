import { CssPlaygroundPage } from "@/components/tools/css-playground";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-playground");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssPlaygroundPage />}>
            <ToolHelp path="/css-playground" />
        </ToolPageShell>
    );
}
