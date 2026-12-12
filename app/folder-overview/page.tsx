import { FolderOverviewPage } from "@/components/tools/folder-overview";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-overview");

export default function Page() {
    return <FolderOverviewPage />;
}
