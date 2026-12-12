import { ProfilePictureMakerPage } from "@/components/tools/profile-picture-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profile-picture-maker");

export default function Page() {
    return <ProfilePictureMakerPage />;
}
