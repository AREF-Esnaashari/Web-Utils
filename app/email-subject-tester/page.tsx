import { EmailSubjectTesterPage } from "@/components/tools/email-subject-tester";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-subject-tester");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmailSubjectTesterPage />}>
            <ToolHelp path="/email-subject-tester" />
        </ToolPageShell>
    );
}
