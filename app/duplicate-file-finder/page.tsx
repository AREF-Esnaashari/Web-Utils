import { DuplicateFileFinderPage } from "@/components/tools/duplicate-file-finder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-file-finder");

export default function Page() {
    return <DuplicateFileFinderPage />;
}
