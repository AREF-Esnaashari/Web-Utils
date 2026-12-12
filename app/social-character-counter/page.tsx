import { SocialCharacterCounterPage } from "@/components/tools/social-character-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-character-counter");

export default function Page() {
    return <SocialCharacterCounterPage />;
}
