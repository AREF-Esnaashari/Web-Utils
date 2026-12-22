import { PxRemEmConverterPage } from "@/components/tools/px-rem-em-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("px-rem-em-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PxRemEmConverterPage />}>
            <ToolHelp path="/px-rem-em-converter" />
        </ToolPageShell>
    );
}
