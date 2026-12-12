import { EstToUtcPage } from "@/components/tools/est-to-utc";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-to-utc");

export default function Page() {
    return <EstToUtcPage />;
}
