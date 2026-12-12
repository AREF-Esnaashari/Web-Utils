import { EncryptedZipCreatorPage } from "@/components/tools/encrypted-zip-creator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-zip-creator");

export default function Page() {
    return <EncryptedZipCreatorPage />;
}
