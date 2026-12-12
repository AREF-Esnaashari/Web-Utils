import { SignificantFiguresPage } from "@/components/tools/significant-figures";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("significant-figures");

export default function Page() {
    return <SignificantFiguresPage />;
}
