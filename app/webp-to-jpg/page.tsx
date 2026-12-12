import { WebpToJpgPage } from "@/components/tools/webp-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webp-to-jpg");

export default function Page() {
    return <WebpToJpgPage />;
}
