import { HeicToPngPage } from "@/components/tools/heic-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-png");

export default function Page() {
    return <HeicToPngPage />;
}
