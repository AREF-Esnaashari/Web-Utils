import { EncryptedShareLinkPage } from "@/components/tools/encrypted-share-link";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-share-link");

export default function Page() {
    return <EncryptedShareLinkPage />;
}
