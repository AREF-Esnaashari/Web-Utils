import { PurchaseOrderGeneratorPage } from "@/components/tools/purchase-order-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("purchase-order-generator");

export default function Page() {
    return <PurchaseOrderGeneratorPage />;
}
