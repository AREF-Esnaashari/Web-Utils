import { InstagramCarouselSplitterPage } from "@/components/tools/instagram-carousel-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-carousel-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InstagramCarouselSplitterPage />}>
            <ToolHelp path="/instagram-carousel-splitter" />
        </ToolPageShell>
    );
}
