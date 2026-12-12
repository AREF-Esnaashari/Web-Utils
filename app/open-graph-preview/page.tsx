import { OpenGraphPreviewPage } from "@/components/tools/open-graph-preview";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("open-graph-preview");

export default function Page() {
    return <OpenGraphPreviewPage />;
}
