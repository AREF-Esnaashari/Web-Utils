import { RemoveDiacriticsPage } from "@/components/tools/remove-diacritics";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-diacritics");

export default function Page() {
    return <RemoveDiacriticsPage />;
}
