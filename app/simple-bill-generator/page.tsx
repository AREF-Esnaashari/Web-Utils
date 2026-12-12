import { SimpleBillGeneratorPage } from "@/components/tools/simple-bill-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("simple-bill-generator");

export default function Page() {
    return <SimpleBillGeneratorPage />;
}
