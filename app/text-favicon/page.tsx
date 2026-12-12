import { TextFaviconPage } from "@/components/tools/text-favicon";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-favicon");

export default function Page() {
    return <TextFaviconPage />;
}
