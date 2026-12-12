import { SmartQuotesToStraightPage } from "@/components/tools/smart-quotes-to-straight";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("smart-quotes-to-straight");

export default function Page() {
    return <SmartQuotesToStraightPage />;
}
