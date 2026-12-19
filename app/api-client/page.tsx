import { ApiClientPage } from "@/app/api-client/_components/api-client-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<ApiClientPage />}>
            <ToolHelp path="/api-client" />
        </ToolPageShell>;
}
