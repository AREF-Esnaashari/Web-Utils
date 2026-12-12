import { FolderSizeAnalyzerPage } from "@/components/tools/folder-size-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-size-analyzer");

export default function Page() {
    return <FolderSizeAnalyzerPage />;
}
