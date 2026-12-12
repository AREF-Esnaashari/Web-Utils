import { LaptopMockupPage } from "@/components/tools/laptop-mockup";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("laptop-mockup");

export default function Page() {
    return <LaptopMockupPage />;
}
