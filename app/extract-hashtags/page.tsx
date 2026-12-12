import { ExtractHashtagsPage } from "@/components/tools/extract-hashtags";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-hashtags");

export default function Page() {
    return <ExtractHashtagsPage />;
}
