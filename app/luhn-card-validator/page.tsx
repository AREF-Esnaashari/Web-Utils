import { LuhnCardValidatorPage } from "@/components/tools/luhn-card-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("luhn-card-validator");

export default function Page() {
    return <LuhnCardValidatorPage />;
}
