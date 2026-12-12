import { TextToOctalPage } from "@/components/tools/text-to-octal";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-octal");

export default function Page() {
    return <TextToOctalPage />;
}
