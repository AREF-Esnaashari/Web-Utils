import { HashtagSuggesterPage } from "@/components/tools/hashtag-suggester";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hashtag-suggester");

export default function Page() {
    return <HashtagSuggesterPage />;
}
