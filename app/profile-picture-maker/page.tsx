import { ProfilePictureMakerPage } from "@/components/tools/profile-picture-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("profile-picture-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ProfilePictureMakerPage />}>
            <ToolHelp path="/profile-picture-maker" />
        </ToolPageShell>
    );
}
