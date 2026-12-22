import { MailMergePage } from "@/components/tools/mail-merge";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mail-merge");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MailMergePage />}>
            <ToolHelp path="/mail-merge" />
        </ToolPageShell>
    );
}
