import { TextRedactorPage } from "@/components/tools/text-redactor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-redactor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextRedactorPage />}>
            <ToolHelp path="/text-redactor" />
        </ToolPageShell>
    );
}
