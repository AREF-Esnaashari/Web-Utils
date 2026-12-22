import { PassportPhotoMakerPage } from "@/components/tools/passport-photo-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("passport-photo-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PassportPhotoMakerPage />}>
            <ToolHelp path="/passport-photo-maker" />
        </ToolPageShell>
    );
}
