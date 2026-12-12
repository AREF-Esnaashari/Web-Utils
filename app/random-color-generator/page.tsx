import { RandomColorGeneratorPage } from "@/components/tools/random-color-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-color-generator");

export default function Page() {
    return <RandomColorGeneratorPage />;
}
