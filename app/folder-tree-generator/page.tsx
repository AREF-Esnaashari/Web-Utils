import { FolderTreeGeneratorPage } from "@/components/tools/folder-tree-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-tree-generator");

export default function Page() {
    return <FolderTreeGeneratorPage />;
}
