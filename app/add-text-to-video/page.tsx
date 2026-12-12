import { AddTextToVideoPage } from "@/components/tools/add-text-to-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-video");

export default function Page() {
    return <AddTextToVideoPage />;
}
