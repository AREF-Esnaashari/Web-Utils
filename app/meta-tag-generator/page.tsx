import { MetaTagGeneratorPage } from "@/components/tools/meta-tag-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("meta-tag-generator");

export default function Page() {
    return <MetaTagGeneratorPage />;
}
