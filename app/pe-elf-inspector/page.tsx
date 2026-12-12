import { PeElfInspectorPage } from "@/components/tools/pe-elf-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pe-elf-inspector");

export default function Page() {
    return <PeElfInspectorPage />;
}
