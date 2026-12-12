import { BusinessCardMakerPage } from "@/components/tools/business-card-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-card-maker");

export default function Page() {
    return <BusinessCardMakerPage />;
}
