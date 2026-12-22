import { textFile } from "@/lib/zip-ops";
import { generateBarcode, parseBarcodeOptionsFromFields } from "@/lib/barcode";
import { formatQrPayloadReport, parseQrPayload } from "@/lib/qr-scanner";
import { generateWifiQrCode, parseWifiQrOptionsFromFields } from "@/lib/wifi-qr";
import { catalogEntry } from "@/lib/catalog";
import { CatalogRunInput, CatalogRunResult } from "@/lib/catalog/shared";
export function runBusiness(slug: string, input: CatalogRunInput): CatalogRunResult {
    if (slug === "barcode-generator") {
        const result = generateBarcode(parseBarcodeOptionsFromFields(input.fields, input.text));
        return {
            text: result.svg,
            files: [
                {
                    name: "barcode.svg",
                    bytes: new TextEncoder().encode(result.svg),
                    mime: "image/svg+xml",
                },
            ],
        };
    }
    if (slug === "wifi-qr-code") {
        const result = generateWifiQrCode(parseWifiQrOptionsFromFields(input.fields, input.text));
        return {
            text: `${result.payload}\n\n${result.svg}`,
            files: [
                {
                    name: "wifi-qr-code.svg",
                    bytes: new TextEncoder().encode(result.svg),
                    mime: "image/svg+xml",
                },
            ],
        };
    }
    if (slug === "qr-code-scanner") {
        const raw = (input.text || input.fields.payload || "").trim();
        if (!raw) {
            throw new Error("Select a QR code image or paste QR payload text.");
        }
        return { text: formatQrPayloadReport(parseQrPayload(raw)) };
    }
    const name = input.fields.a || "Client";
    const amount = input.fields.b || "0";
    const notes = input.fields.c || input.text || "";
    const body = [
        catalogEntry(slug)?.name ?? slug,
        `Name: ${name}`,
        `Amount / details: ${amount}`,
        notes,
        `Created locally on ${new Date().toISOString().slice(0, 10)}`,
    ].join("\n");
    const file = textFile(`${slug}.txt`, body);
    return { text: body, files: [{ ...file, mime: "text/plain" }] };
}