import { FancyToPlainTextPage } from "@/components/tools/fancy-to-plain-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fancy-to-plain-text");

export default function Page() {
    return <FancyToPlainTextPage />;
}
