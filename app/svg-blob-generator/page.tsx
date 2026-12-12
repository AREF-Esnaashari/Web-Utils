import { SvgBlobGeneratorPage } from "@/components/tools/svg-blob-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-blob-generator");

export default function Page() {
    return <SvgBlobGeneratorPage />;
}
