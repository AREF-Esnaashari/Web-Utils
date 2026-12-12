import { ReverseTextPage } from "@/components/tools/reverse-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-text");

export default function Page() {
    return <ReverseTextPage />;
}
