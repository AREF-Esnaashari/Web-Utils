import { ReversePdfPagesPage } from "@/components/tools/reverse-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-pdf-pages");

export default function Page() {
    return <ReversePdfPagesPage />;
}
