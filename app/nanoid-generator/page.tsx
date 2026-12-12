import { NanoidGeneratorPage } from "@/components/tools/nanoid-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nanoid-generator");

export default function Page() {
    return <NanoidGeneratorPage />;
}
