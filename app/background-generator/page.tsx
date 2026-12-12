import { BackgroundGeneratorPage } from "@/components/tools/background-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("background-generator");

export default function Page() {
    return <BackgroundGeneratorPage />;
}
