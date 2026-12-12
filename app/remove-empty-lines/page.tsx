import { RemoveEmptyLinesPage } from "@/components/tools/remove-empty-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-empty-lines");

export default function Page() {
    return <RemoveEmptyLinesPage />;
}
