import { PasswordStrengthCheckerPage } from "@/components/tools/password-strength-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PasswordStrengthCheckerPage />}>
            <ToolHelp path="/password-strength-checker" />
        </ToolPageShell>
    );
}
