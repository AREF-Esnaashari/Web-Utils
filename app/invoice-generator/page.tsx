import { InvoiceGeneratorPage } from "@/components/tools/invoice-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invoice-generator");

export default function Page() {
    return <InvoiceGeneratorPage />;
}
