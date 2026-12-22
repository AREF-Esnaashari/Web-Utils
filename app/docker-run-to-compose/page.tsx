import { DockerRunToComposePage } from "@/components/tools/docker-run-to-compose";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docker-run-to-compose");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DockerRunToComposePage />}>
            <ToolHelp path="/docker-run-to-compose" />
        </ToolPageShell>
    );
}
