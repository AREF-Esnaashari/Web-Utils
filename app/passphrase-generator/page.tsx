import { PassphraseGeneratorPage } from "@/components/tools/passphrase-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("passphrase-generator");

export default function Page() {
    return <PassphraseGeneratorPage />;
}
