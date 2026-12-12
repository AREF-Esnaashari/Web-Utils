import { HashIdentifierPage } from "@/components/tools/hash-identifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hash-identifier");

export default function Page() {
    return <HashIdentifierPage />;
}
