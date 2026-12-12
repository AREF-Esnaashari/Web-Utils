import { CssBlobGeneratorPage } from "@/components/tools/css-blob-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-blob-generator");

export default function Page() {
    return <CssBlobGeneratorPage />;
}
