import { HashtagFormatterPage } from "@/components/tools/hashtag-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hashtag-formatter");

export default function Page() {
    return <HashtagFormatterPage />;
}
