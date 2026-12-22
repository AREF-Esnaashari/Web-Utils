import { QuadraticEquationSolverPage } from "@/components/tools/quadratic-equation-solver";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quadratic-equation-solver");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QuadraticEquationSolverPage />}>
            <ToolHelp path="/quadratic-equation-solver" />
        </ToolPageShell>
    );
}
