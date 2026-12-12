import { AvifToPngPage } from "@/components/tools/avif-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("avif-to-png");

export default function Page() {
    return <AvifToPngPage />;
}
