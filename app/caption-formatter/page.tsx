import { CaptionFormatterPage } from "@/components/tools/caption-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("caption-formatter");

export default function Page() {
    return <CaptionFormatterPage />;
}
