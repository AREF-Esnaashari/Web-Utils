import { Ean13BarcodePage } from "@/components/tools/ean-13-barcode";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ean-13-barcode");

export default function Page() {
    return <Ean13BarcodePage />;
}
