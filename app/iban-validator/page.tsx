import { IbanValidatorPage } from "@/components/tools/iban-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("iban-validator");

export default function Page() {
    return <IbanValidatorPage />;
}
