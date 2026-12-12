import { DecryptTextPage } from "@/components/tools/decrypt-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("decrypt-text");

export default function Page() {
    return <DecryptTextPage />;
}
