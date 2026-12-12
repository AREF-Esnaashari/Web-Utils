import { TotpGeneratorPage } from "@/components/tools/totp-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("totp-generator");

export default function Page() {
    return <TotpGeneratorPage />;
}
