import { JpgToWebpPage } from "@/components/tools/jpg-to-webp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-webp");

export default function Page() {
    return <JpgToWebpPage />;
}
