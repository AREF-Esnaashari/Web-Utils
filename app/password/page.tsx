import { PasswordPage } from "@/app/password/_components/password-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<PasswordPage />}>
            <ToolHelp path="/password" />
        </ToolPageShell>;
}
