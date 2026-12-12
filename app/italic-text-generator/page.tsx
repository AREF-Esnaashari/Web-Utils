import { ItalicTextGeneratorPage } from "@/components/tools/italic-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("italic-text-generator");

export default function Page() {
    return <ItalicTextGeneratorPage />;
}
