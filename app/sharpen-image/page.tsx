import { SharpenImagePage } from "@/components/tools/sharpen-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sharpen-image");

export default function Page() {
    return <SharpenImagePage />;
}
