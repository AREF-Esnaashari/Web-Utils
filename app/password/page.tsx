import { PasswordPage } from "@/app/password/_components/password-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<PasswordPage />}>
            <ToolHelp path="/password" />
        </ToolPageShell>;
}
