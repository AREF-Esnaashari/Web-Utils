import { HeicToWebpPage } from "@/components/tools/heic-to-webp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-webp");

export default function Page() {
    return <HeicToWebpPage />;
}
