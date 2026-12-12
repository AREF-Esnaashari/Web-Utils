import { PackingSlipGeneratorPage } from "@/components/tools/packing-slip-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("packing-slip-generator");

export default function Page() {
    return <PackingSlipGeneratorPage />;
}
