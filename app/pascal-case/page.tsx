import { PascalCasePage } from "@/components/tools/pascal-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pascal-case");

export default function Page() {
    return <PascalCasePage />;
}
