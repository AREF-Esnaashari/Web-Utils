import { VcfContactsConverterPage } from "@/components/tools/vcf-contacts-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vcf-contacts-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VcfContactsConverterPage />}>
            <ToolHelp path="/vcf-contacts-converter" />
        </ToolPageShell>
    );
}
