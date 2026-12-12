import { FancyTextGeneratorPage } from "@/components/tools/fancy-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fancy-text-generator");

export default function Page() {
    return <FancyTextGeneratorPage />;
}
