import { BoldTextGeneratorPage } from "@/components/tools/bold-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bold-text-generator");

export default function Page() {
    return <BoldTextGeneratorPage />;
}
