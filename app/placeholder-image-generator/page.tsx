import { PlaceholderImageGeneratorPage } from "@/components/tools/placeholder-image-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("placeholder-image-generator");

export default function Page() {
    return <PlaceholderImageGeneratorPage />;
}
