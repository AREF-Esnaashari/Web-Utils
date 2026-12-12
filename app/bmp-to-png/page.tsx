import { BmpToPngPage } from "@/components/tools/bmp-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bmp-to-png");

export default function Page() {
    return <BmpToPngPage />;
}
