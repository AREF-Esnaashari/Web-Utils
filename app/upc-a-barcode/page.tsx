import { UpcABarcodePage } from "@/components/tools/upc-a-barcode";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("upc-a-barcode");

export default function Page() {
    return <UpcABarcodePage />;
}
