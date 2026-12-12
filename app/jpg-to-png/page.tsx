import { JpgToPngPage } from "@/components/tools/jpg-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-png");

export default function Page() {
    return <JpgToPngPage />;
}
