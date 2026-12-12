import { MockDataGeneratorPage } from "@/components/tools/mock-data-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-data-generator");

export default function Page() {
    return <MockDataGeneratorPage />;
}
