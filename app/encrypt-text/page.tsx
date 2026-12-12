import { EncryptTextPage } from "@/components/tools/encrypt-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypt-text");

export default function Page() {
    return <EncryptTextPage />;
}
