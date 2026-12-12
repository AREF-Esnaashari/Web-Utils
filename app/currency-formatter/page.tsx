import { CurrencyFormatterPage } from "@/components/tools/currency-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("currency-formatter");

export default function Page() {
    return <CurrencyFormatterPage />;
}
