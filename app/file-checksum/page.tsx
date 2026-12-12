import { FileChecksumPage } from "@/components/tools/file-checksum";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-checksum");

export default function Page() {
    return <FileChecksumPage />;
}
