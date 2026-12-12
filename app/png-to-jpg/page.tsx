import { PngToJpgPage } from "@/components/tools/png-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-jpg");

export default function Page() {
    return <PngToJpgPage />;
}
