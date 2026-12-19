import { EmailListCleanerPage } from "@/components/tools/email-list-cleaner";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("email-list-cleaner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmailListCleanerPage />}>
            <ToolHelp path="/email-list-cleaner" />
        </ToolPageShell>
    );
}
