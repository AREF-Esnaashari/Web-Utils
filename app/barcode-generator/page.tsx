import { BarcodeGeneratorPage } from "@/components/tools/barcode-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("barcode-generator");

export default function Page() {
    return <BarcodeGeneratorPage />;
}
