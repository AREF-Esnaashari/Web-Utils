import { FontPreviewPage } from "@/components/tools/font-preview";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-preview");

export default function Page() {
    return <FontPreviewPage />;
}
