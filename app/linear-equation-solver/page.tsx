import { LinearEquationSolverPage } from "@/components/tools/linear-equation-solver";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-equation-solver");

export default function Page() {
    return <LinearEquationSolverPage />;
}
