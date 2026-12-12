import { Argon2HashPage } from "@/components/tools/argon2-hash";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("argon2-hash");

export default function Page() {
    return <Argon2HashPage />;
}
