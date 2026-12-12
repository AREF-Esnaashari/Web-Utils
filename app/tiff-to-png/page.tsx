import { TiffToPngPage } from "@/components/tools/tiff-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tiff-to-png");

export default function Page() {
    return <TiffToPngPage />;
}
