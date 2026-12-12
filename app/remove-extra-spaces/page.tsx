import { RemoveExtraSpacesPage } from "@/components/tools/remove-extra-spaces";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-extra-spaces");

export default function Page() {
    return <RemoveExtraSpacesPage />;
}
