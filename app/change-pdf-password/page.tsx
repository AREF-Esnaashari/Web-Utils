import { ChangePdfPasswordPage } from "@/components/tools/change-pdf-password";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("change-pdf-password");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ChangePdfPasswordPage />}>
            <ToolHelp path="/change-pdf-password" />
        </ToolPageShell>
    );
}
