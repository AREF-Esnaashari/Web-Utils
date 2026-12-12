import { ChecksumFileToolPage } from "@/components/tools/checksum-file-tool";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("checksum-file-tool");

export default function Page() {
    return <ChecksumFileToolPage />;
}
