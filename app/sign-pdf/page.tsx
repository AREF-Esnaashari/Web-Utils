import { SignPdfPage } from "@/components/tools/sign-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sign-pdf");

export default function Page() {
    return <SignPdfPage />;
}
