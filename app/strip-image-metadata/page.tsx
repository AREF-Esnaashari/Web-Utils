import { StripImageMetadataPage } from "@/components/tools/strip-image-metadata";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-image-metadata");

export default function Page() {
    return <StripImageMetadataPage />;
}
