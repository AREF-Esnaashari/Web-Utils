import { TextCleanerPage } from "@/components/tools/text-cleaner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-cleaner");

export default function Page() {
    return <TextCleanerPage />;
}
