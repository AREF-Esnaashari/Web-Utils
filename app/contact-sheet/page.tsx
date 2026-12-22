import { ContactSheetPage } from "@/components/tools/contact-sheet";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contact-sheet");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ContactSheetPage />}>
            <ToolHelp path="/contact-sheet" />
        </ToolPageShell>
    );
}
