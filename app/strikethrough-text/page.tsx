import { StrikethroughTextPage } from "@/components/tools/strikethrough-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strikethrough-text");

export default function Page() {
    return <StrikethroughTextPage />;
}
