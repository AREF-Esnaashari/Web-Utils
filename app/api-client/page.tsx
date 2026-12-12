import { ApiClientPage } from "@/components/api-client/api-client-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";

export default function Page() {
    return <ToolPageShell toolSlot={<ApiClientPage />} />;
}
