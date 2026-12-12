import { ClassicalCiphersPage } from "@/components/tools/classical-ciphers";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("classical-ciphers");

export default function Page() {
    return <ClassicalCiphersPage />;
}
