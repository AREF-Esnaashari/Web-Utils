import { BcryptGeneratorPage } from "@/components/tools/bcrypt-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bcrypt-generator");

export default function Page() {
    return <BcryptGeneratorPage />;
}
