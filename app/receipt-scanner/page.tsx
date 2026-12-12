import { ReceiptScannerPage } from "@/components/tools/receipt-scanner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("receipt-scanner");

export default function Page() {
    return <ReceiptScannerPage />;
}
