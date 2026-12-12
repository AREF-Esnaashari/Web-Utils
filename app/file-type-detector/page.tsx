import { FileTypeDetectorPage } from "@/components/tools/file-type-detector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-type-detector");

export default function Page() {
    return <FileTypeDetectorPage />;
}
