import { ApiClientPage } from "@/app/api-client/_components/api-client-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<ApiClientPage />}>
            <ToolHelp path="/api-client" />
        </ToolPageShell>;
}
