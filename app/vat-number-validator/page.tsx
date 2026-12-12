import { VatNumberValidatorPage } from "@/components/tools/vat-number-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-number-validator");

export default function Page() {
    return <VatNumberValidatorPage />;
}
