import { FilmGrainPage } from "@/components/tools/film-grain";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("film-grain");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FilmGrainPage />}>
            <ToolHelp path="/film-grain" />
        </ToolPageShell>
    );
}
