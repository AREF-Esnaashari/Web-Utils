import { PassportPhotoMakerPage } from "@/components/tools/passport-photo-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("passport-photo-maker");

export default function Page() {
    return <PassportPhotoMakerPage />;
}
