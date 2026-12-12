import { BatchFileRenamePage } from "@/components/tools/batch-file-rename";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-file-rename");

export default function Page() {
    return <BatchFileRenamePage />;
}
