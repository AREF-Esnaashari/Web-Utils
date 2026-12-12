import { QuoteGeneratorPage } from "@/components/tools/quote-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quote-generator");

export default function Page() {
    return <QuoteGeneratorPage />;
}
