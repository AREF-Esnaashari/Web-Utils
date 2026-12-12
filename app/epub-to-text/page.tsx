import { EpubToTextPage } from "@/components/tools/epub-to-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("epub-to-text");

export default function Page() {
    return <EpubToTextPage />;
}
