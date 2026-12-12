import { DockerRunToComposePage } from "@/components/tools/docker-run-to-compose";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docker-run-to-compose");

export default function Page() {
    return <DockerRunToComposePage />;
}
