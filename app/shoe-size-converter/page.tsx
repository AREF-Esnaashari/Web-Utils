import { ShoeSizeConverterPage } from "@/components/tools/shoe-size-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shoe-size-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ShoeSizeConverterPage />}>
            <ToolHelp path="/shoe-size-converter" />
        </ToolPageShell>
    );
}
