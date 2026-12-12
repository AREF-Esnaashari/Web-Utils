import { TextToPdfPage } from "@/components/tools/text-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-pdf");

export default function Page() {
    return <TextToPdfPage />;
}
