import { SignPdfPage } from "@/components/tools/sign-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sign-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SignPdfPage />}>
            <ToolHelp path="/sign-pdf" />
        </ToolPageShell>
    );
}
