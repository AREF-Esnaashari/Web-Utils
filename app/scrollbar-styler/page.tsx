import { ScrollbarStylerPage } from "@/components/tools/scrollbar-styler";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scrollbar-styler");

export default function Page() {
    return <ScrollbarStylerPage />;
}
