import { RandomBytesGeneratorPage } from "@/components/tools/random-bytes-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-bytes-generator");

export default function Page() {
    return <RandomBytesGeneratorPage />;
}
