import { HtmlToPdfPage } from "@/components/tools/html-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-pdf");

export default function Page() {
    return <HtmlToPdfPage />;
}
