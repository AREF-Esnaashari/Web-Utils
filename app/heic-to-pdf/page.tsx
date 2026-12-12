import { HeicToPdfPage } from "@/components/tools/heic-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-pdf");

export default function Page() {
    return <HeicToPdfPage />;
}
