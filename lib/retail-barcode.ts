import {
    DEFAULT_BAR_HEIGHT,
    DEFAULT_MODULE_WIDTH,
    computeGs1CheckDigit,
    generateBarcode,
    type GeneratedBarcode,
} from "@/lib/barcode";

/** Retail GS1 symbologies served by the dedicated EAN-13 and UPC-A tools. */
export type RetailFormat = "ean13" | "upca";

export interface RetailBarcodeInput {
    value: string;
    moduleWidth?: string;
    barHeight?: string;
    showText?: boolean;
    foregroundColor?: string;
    backgroundColor?: string;
}

export interface RetailBarcodeInfo {
    /** Full code including the check digit. */
    code: string;
    checkDigit: string;
    /** True when the check digit was calculated because the input had no check digit. */
    checkDigitAdded: boolean;
    /** Human-readable description of the prefix or number system. */
    prefixMeaning: string;
    /** The same item expressed in the other format, when one exists. */
    equivalent: { label: string; code: string } | null;
    barcode: GeneratedBarcode;
}

export type RetailBarcodeResult = { ok: true; data: RetailBarcodeInfo } | { ok: false; error: string };

const SPEC: Record<RetailFormat, { name: string; dataLength: number }> = {
    ean13: { name: "EAN-13", dataLength: 12 },
    upca: { name: "UPC-A", dataLength: 11 },
};

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/** GS1 prefix ranges (first three digits of an EAN-13) and the issuing GS1 member organisation or use. */
const GS1_PREFIXES: [number, number, string][] = [
    [0, 19, "GS1 US (United States and Canada, UPC-A compatible)"],
    [20, 29, "Restricted distribution (in-store / internal use)"],
    [30, 39, "GS1 US (drugs and health products)"],
    [40, 49, "Restricted distribution (in-store / internal use)"],
    [50, 59, "GS1 US (coupons)"],
    [60, 139, "GS1 US (United States and Canada)"],
    [200, 299, "Restricted distribution (in-store / internal use)"],
    [300, 379, "GS1 France"],
    [380, 380, "GS1 Bulgaria"],
    [383, 383, "GS1 Slovenia"],
    [385, 385, "GS1 Croatia"],
    [387, 387, "GS1 Bosnia and Herzegovina"],
    [389, 389, "GS1 Montenegro"],
    [400, 440, "GS1 Germany"],
    [450, 459, "GS1 Japan"],
    [460, 469, "GS1 Russia"],
    [470, 470, "GS1 Kyrgyzstan"],
    [471, 471, "GS1 Taiwan"],
    [474, 474, "GS1 Estonia"],
    [475, 475, "GS1 Latvia"],
    [476, 476, "GS1 Azerbaijan"],
    [477, 477, "GS1 Lithuania"],
    [478, 478, "GS1 Uzbekistan"],
    [479, 479, "GS1 Sri Lanka"],
    [480, 480, "GS1 Philippines"],
    [481, 481, "GS1 Belarus"],
    [482, 482, "GS1 Ukraine"],
    [484, 484, "GS1 Moldova"],
    [485, 485, "GS1 Armenia"],
    [486, 486, "GS1 Georgia"],
    [487, 487, "GS1 Kazakhstan"],
    [489, 489, "GS1 Hong Kong"],
    [490, 499, "GS1 Japan"],
    [500, 509, "GS1 UK"],
    [520, 521, "GS1 Greece"],
    [528, 528, "GS1 Lebanon"],
    [529, 529, "GS1 Cyprus"],
    [530, 530, "GS1 Albania"],
    [531, 531, "GS1 North Macedonia"],
    [535, 535, "GS1 Malta"],
    [539, 539, "GS1 Ireland"],
    [540, 549, "GS1 Belgium and Luxembourg"],
    [560, 560, "GS1 Portugal"],
    [569, 569, "GS1 Iceland"],
    [570, 579, "GS1 Denmark"],
    [590, 590, "GS1 Poland"],
    [594, 594, "GS1 Romania"],
    [599, 599, "GS1 Hungary"],
    [600, 601, "GS1 South Africa"],
    [608, 608, "GS1 Bahrain"],
    [609, 609, "GS1 Mauritius"],
    [611, 611, "GS1 Morocco"],
    [613, 613, "GS1 Algeria"],
    [616, 616, "GS1 Kenya"],
    [619, 619, "GS1 Tunisia"],
    [621, 621, "GS1 Syria"],
    [622, 622, "GS1 Egypt"],
    [625, 625, "GS1 Jordan"],
    [626, 626, "GS1 Iran"],
    [628, 628, "GS1 Saudi Arabia"],
    [629, 629, "GS1 United Arab Emirates"],
    [640, 649, "GS1 Finland"],
    [690, 699, "GS1 China"],
    [700, 709, "GS1 Norway"],
    [729, 729, "GS1 Israel"],
    [730, 739, "GS1 Sweden"],
    [740, 740, "GS1 Guatemala"],
    [750, 750, "GS1 Mexico"],
    [754, 755, "GS1 Canada"],
    [760, 769, "GS1 Switzerland"],
    [770, 771, "GS1 Colombia"],
    [773, 773, "GS1 Uruguay"],
    [775, 775, "GS1 Peru"],
    [778, 779, "GS1 Argentina"],
    [780, 780, "GS1 Chile"],
    [784, 784, "GS1 Paraguay"],
    [786, 786, "GS1 Ecuador"],
    [789, 790, "GS1 Brazil"],
    [800, 839, "GS1 Italy"],
    [840, 849, "GS1 Spain"],
    [850, 850, "GS1 Cuba"],
    [858, 858, "GS1 Slovakia"],
    [859, 859, "GS1 Czech Republic"],
    [860, 860, "GS1 Serbia"],
    [865, 865, "GS1 Mongolia"],
    [868, 869, "GS1 Turkey"],
    [870, 879, "GS1 Netherlands"],
    [880, 880, "GS1 South Korea"],
    [884, 884, "GS1 Cambodia"],
    [885, 885, "GS1 Thailand"],
    [888, 888, "GS1 Singapore"],
    [890, 890, "GS1 India"],
    [893, 893, "GS1 Vietnam"],
    [896, 896, "GS1 Pakistan"],
    [899, 899, "GS1 Indonesia"],
    [900, 919, "GS1 Austria"],
    [930, 939, "GS1 Australia"],
    [940, 949, "GS1 New Zealand"],
    [950, 950, "GS1 Global Office"],
    [955, 955, "GS1 Malaysia"],
    [958, 958, "GS1 Macau"],
    [977, 977, "Serial publications (ISSN)"],
    [978, 979, "Books (ISBN, Bookland)"],
    [980, 980, "Refund receipts"],
    [981, 984, "Coupons (common currency area)"],
    [990, 999, "Coupons"],
];

const UPC_NUMBER_SYSTEMS: Record<string, string> = {
    "0": "Regular UPC product code",
    "1": "Regular UPC product code",
    "2": "Random-weight items (meat, produce) priced in store",
    "3": "Drugs and health products (National Drug Code)",
    "4": "In-store use without format restrictions (loyalty cards, store items)",
    "5": "Coupons",
    "6": "Regular UPC product code",
    "7": "Regular UPC product code",
    "8": "Regular UPC product code",
    "9": "Coupons",
};

/** Describe the GS1 prefix of a 13-digit code. */
export function describeGs1Prefix(code: string): string {
    const prefix = Number(code.slice(0, 3));
    const match = GS1_PREFIXES.find(([from, to]) => prefix >= from && prefix <= to);
    return match ? `${code.slice(0, 3)}: ${match[2]}` : `${code.slice(0, 3)}: Unassigned or reserved GS1 prefix`;
}

/** Describe the leading number-system digit of a UPC-A code. */
export function describeUpcNumberSystem(code: string): string {
    return `${code[0]}: ${UPC_NUMBER_SYSTEMS[code[0]]}`;
}

function parseRange(raw: string | undefined, fallback: number, min: number, max: number, label: string): number {
    if (raw === undefined || raw.trim() === "") return fallback;
    const n = Number(raw.trim());
    if (!Number.isInteger(n) || n < min || n > max) {
        throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
    }
    return n;
}

/**
 * Validate an EAN-13 or UPC-A number (spaces and hyphens ignored), add or verify
 * the GS1 check digit and render the barcode.
 */
export function buildRetailBarcode(format: RetailFormat, input: RetailBarcodeInput): RetailBarcodeResult {
    const { name, dataLength } = SPEC[format];
    const digits = input.value.replace(/[\s-]/g, "");
    try {
        if (!digits) throw new Error(`Enter ${dataLength} or ${dataLength + 1} digits for the ${name} code.`);
        if (!/^\d+$/.test(digits)) throw new Error(`${name} codes contain digits 0-9 only (spaces and hyphens are ignored).`);
        if (digits.length !== dataLength && digits.length !== dataLength + 1) {
            throw new Error(
                `${name} needs ${dataLength} digits (check digit added for you) or ${dataLength + 1} digits including the check digit. You entered ${digits.length}.`,
            );
        }
        const expected = String(computeGs1CheckDigit(digits.slice(0, dataLength)));
        if (digits.length === dataLength + 1 && digits[dataLength] !== expected) {
            throw new Error(
                `Check digit ${digits[dataLength]} is wrong for ${digits.slice(0, dataLength)}. The correct check digit is ${expected}, so the full code is ${digits.slice(0, dataLength)}${expected}.`,
            );
        }
        const code = `${digits.slice(0, dataLength)}${expected}`;
        const foregroundColor = input.foregroundColor ?? "#000000";
        const backgroundColor = input.backgroundColor ?? "#ffffff";
        if (!HEX_COLOR.test(foregroundColor) || !HEX_COLOR.test(backgroundColor)) {
            throw new Error("Colours must be 6-digit hex values like #000000.");
        }
        if (foregroundColor.toLowerCase() === backgroundColor.toLowerCase()) {
            throw new Error("Bar and background colours must differ so scanners can read the code.");
        }
        const barcode = generateBarcode({
            format,
            value: code,
            moduleWidth: parseRange(input.moduleWidth, DEFAULT_MODULE_WIDTH, 1, 6, "Bar width"),
            barHeight: parseRange(input.barHeight, DEFAULT_BAR_HEIGHT, 30, 240, "Bar height"),
            showText: input.showText ?? true,
            foregroundColor,
            backgroundColor,
        });

        let equivalent: RetailBarcodeInfo["equivalent"] = null;
        let prefixMeaning: string;
        if (format === "upca") {
            prefixMeaning = describeUpcNumberSystem(code);
            equivalent = { label: "EAN-13 equivalent", code: `0${code}` };
        } else {
            prefixMeaning = describeGs1Prefix(code);
            if (code.startsWith("0")) equivalent = { label: "UPC-A equivalent", code: code.slice(1) };
        }

        return {
            ok: true,
            data: {
                code,
                checkDigit: expected,
                checkDigitAdded: digits.length === dataLength,
                prefixMeaning,
                equivalent,
                barcode,
            },
        };
    } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
}
