import { catalogSpec, mergedCatalogFields } from "@/lib/catalog-kind";
import { runCatalogCalc } from "@/lib/catalog-calc";
import { runCatalogText } from "@/lib/catalog-text";
import { runAudio } from "@/lib/catalog/audio";
import { runBusiness } from "@/lib/catalog/business";
import { runData } from "@/lib/catalog/data";
import { runDesign } from "@/lib/catalog/design";
import { runDeveloper } from "@/lib/catalog/developer";
import { runFiles } from "@/lib/catalog/files";
import { runImage } from "@/lib/catalog/image";
import { runPdf } from "@/lib/catalog/pdf";
import { runSecurity } from "@/lib/catalog/security";
import type { CatalogRunFile, CatalogRunInput, CatalogRunResult } from "@/lib/catalog/shared";

export type { CatalogRunFile, CatalogRunInput, CatalogRunResult };

type CatalogHandler = (slug: string, input: CatalogRunInput) => Promise<CatalogRunResult> | CatalogRunResult;

const CATALOG_HANDLERS: Record<string, CatalogHandler> = {
    pdf: runPdf,
    image: runImage,
    audio: runAudio,
    files: runFiles,
    data: runData,
    calc: (slug, input) => ({ text: runCatalogCalc(slug, input.fields) }),
    business: runBusiness,
    security: runSecurity,
    design: (slug, input) => ({ text: runDesign(slug, input.fields) }),
    developer: async (slug, input) => ({ text: await runDeveloper(slug, input.text, input.fields) }),
};

export async function runCatalogTool(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    const spec = catalogSpec(slug);
    const normalized: CatalogRunInput = {
        ...input,
        fields: mergedCatalogFields(spec, input.fields),
    };
    const handler = CATALOG_HANDLERS[spec.op];
    if (handler) return handler(slug, normalized);
    return { text: runCatalogText(slug, normalized.text, normalized.fields) };
}
