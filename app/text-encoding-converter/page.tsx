import { TextEncodingConverterPage } from "@/components/tools/text-encoding-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-encoding-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextEncodingConverterPage />}>
            <ToolHelp path="/text-encoding-converter" />
        </ToolPageShell>
    );
}
