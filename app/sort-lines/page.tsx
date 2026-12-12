import { SortLinesPage } from "@/components/tools/sort-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sort-lines");

export default function Page() {
    return <SortLinesPage />;
}
