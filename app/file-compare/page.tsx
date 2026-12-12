import { FileComparePage } from "@/components/tools/file-compare";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-compare");

export default function Page() {
    return <FileComparePage />;
}
