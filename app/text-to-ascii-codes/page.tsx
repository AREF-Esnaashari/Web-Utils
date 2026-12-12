import { TextToAsciiCodesPage } from "@/components/tools/text-to-ascii-codes";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-ascii-codes");

export default function Page() {
    return <TextToAsciiCodesPage />;
}
