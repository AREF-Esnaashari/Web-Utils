import { ReadmeGeneratorPage } from "@/components/tools/readme-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("readme-generator");

export default function Page() {
    return <ReadmeGeneratorPage />;
}
