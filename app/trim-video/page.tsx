import { TrimVideoPage } from "@/components/tools/trim-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-video");

export default function Page() {
    return <TrimVideoPage />;
}
