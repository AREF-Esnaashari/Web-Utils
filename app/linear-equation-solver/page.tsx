import { LinearEquationSolverPage } from "@/components/tools/linear-equation-solver";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-equation-solver");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LinearEquationSolverPage />}>
            <ToolHelp path="/linear-equation-solver" />
        </ToolPageShell>
    );
}
