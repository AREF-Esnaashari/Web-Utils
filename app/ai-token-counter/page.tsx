import { AiTokenCounterPage } from "@/components/tools/ai-token-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ai-token-counter");

export default function Page() {
    return <AiTokenCounterPage />;
}
