import { RemoveDuplicateLinesPage } from "@/components/tools/remove-duplicate-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-duplicate-lines");

export default function Page() {
    return <RemoveDuplicateLinesPage />;
}
