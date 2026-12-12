import { WebpToPngPage } from "@/components/tools/webp-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webp-to-png");

export default function Page() {
    return <WebpToPngPage />;
}
