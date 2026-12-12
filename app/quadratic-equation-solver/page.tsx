import { QuadraticEquationSolverPage } from "@/components/tools/quadratic-equation-solver";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quadratic-equation-solver");

export default function Page() {
    return <QuadraticEquationSolverPage />;
}
