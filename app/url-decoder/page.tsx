import { UrlDecoderPage } from "@/components/tools/url-decoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("url-decoder");

export default function Page() {
    return <UrlDecoderPage />;
}
