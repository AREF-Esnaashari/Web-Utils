import { ExtractPhoneNumbersPage } from "@/components/tools/extract-phone-numbers";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-phone-numbers");

export default function Page() {
    return <ExtractPhoneNumbersPage />;
}
