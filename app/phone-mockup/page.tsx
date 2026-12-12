import { PhoneMockupPage } from "@/components/tools/phone-mockup";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("phone-mockup");

export default function Page() {
    return <PhoneMockupPage />;
}
