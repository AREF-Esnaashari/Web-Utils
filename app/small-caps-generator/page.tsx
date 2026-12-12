import { SmallCapsGeneratorPage } from "@/components/tools/small-caps-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("small-caps-generator");

export default function Page() {
    return <SmallCapsGeneratorPage />;
}
