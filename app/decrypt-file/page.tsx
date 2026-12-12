import { DecryptFilePage } from "@/components/tools/decrypt-file";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("decrypt-file");

export default function Page() {
    return <DecryptFilePage />;
}
