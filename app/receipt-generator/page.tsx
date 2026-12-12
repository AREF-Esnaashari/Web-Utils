import { ReceiptGeneratorPage } from "@/components/tools/receipt-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("receipt-generator");

export default function Page() {
    return <ReceiptGeneratorPage />;
}
