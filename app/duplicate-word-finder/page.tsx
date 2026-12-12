import { DuplicateWordFinderPage } from "@/components/tools/duplicate-word-finder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-word-finder");

export default function Page() {
    return <DuplicateWordFinderPage />;
}
