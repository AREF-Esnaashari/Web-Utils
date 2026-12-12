import { NeoBrutalismGeneratorPage } from "@/components/tools/neo-brutalism-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("neo-brutalism-generator");

export default function Page() {
    return <NeoBrutalismGeneratorPage />;
}
