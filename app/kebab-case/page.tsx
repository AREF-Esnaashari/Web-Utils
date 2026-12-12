import { KebabCasePage } from "@/components/tools/kebab-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("kebab-case");

export default function Page() {
    return <KebabCasePage />;
}
