import { TextToBinaryPage } from "@/components/tools/text-to-binary";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-binary");

export default function Page() {
    return <TextToBinaryPage />;
}
