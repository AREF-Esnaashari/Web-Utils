import { PasswordGeneratorPage } from "@/components/tools/password-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("password-generator");

export default function Page() {
    return <PasswordGeneratorPage />;
}
