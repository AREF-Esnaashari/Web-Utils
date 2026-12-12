import { TextToHexPage } from "@/components/tools/text-to-hex";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-hex");

export default function Page() {
    return <TextToHexPage />;
}
