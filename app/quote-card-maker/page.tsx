import { QuoteCardMakerPage } from "@/components/tools/quote-card-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quote-card-maker");

export default function Page() {
    return <QuoteCardMakerPage />;
}
