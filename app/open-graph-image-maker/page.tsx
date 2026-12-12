import { OpenGraphImageMakerPage } from "@/components/tools/open-graph-image-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("open-graph-image-maker");

export default function Page() {
    return <OpenGraphImageMakerPage />;
}
