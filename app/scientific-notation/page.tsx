import { ScientificNotationPage } from "@/components/tools/scientific-notation";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scientific-notation");

export default function Page() {
    return <ScientificNotationPage />;
}
