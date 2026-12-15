/**
 * DOM-free unit conversion for the Unit Converter tool.
 *
 * Linear units are stored as a factor to the category's base unit.
 * Temperature is affine and handled separately.
 */

export type UnitCategory = "length" | "mass" | "temperature" | "volume" | "area" | "speed" | "time" | "data";

export interface UnitDef {
    id: string;
    label: string;
    symbol: string;
    /** Multiply by this to get the base unit (linear categories only). */
    factor: number;
}

export interface CategoryDef {
    id: UnitCategory;
    label: string;
    units: UnitDef[];
    defaultFrom: string;
    defaultTo: string;
}

const u = (id: string, label: string, symbol: string, factor: number): UnitDef => ({ id, label, symbol, factor });

/** US customary volumes are defined from the US gallon (231 in³ = 3.785411784 L). */
const US_GALLON = 3.785411784;

export const UNIT_CATEGORIES: CategoryDef[] = [
    {
        id: "length",
        label: "Length",
        defaultFrom: "km",
        defaultTo: "mi",
        units: [
            u("mm", "Millimetre", "mm", 0.001),
            u("cm", "Centimetre", "cm", 0.01),
            u("m", "Metre", "m", 1),
            u("km", "Kilometre", "km", 1000),
            u("in", "Inch", "in", 0.0254),
            u("ft", "Foot", "ft", 0.3048),
            u("yd", "Yard", "yd", 0.9144),
            u("mi", "Mile", "mi", 1609.344),
            u("nmi", "Nautical mile", "nmi", 1852),
        ],
    },
    {
        id: "mass",
        label: "Mass",
        defaultFrom: "kg",
        defaultTo: "lb",
        units: [
            u("mg", "Milligram", "mg", 0.000001),
            u("g", "Gram", "g", 0.001),
            u("kg", "Kilogram", "kg", 1),
            u("t", "Tonne", "t", 1000),
            u("oz", "Ounce", "oz", 0.028349523125),
            u("lb", "Pound", "lb", 0.45359237),
            u("st", "Stone", "st", 6.35029318),
            u("ton-us", "US ton", "ton", 907.18474),
        ],
    },
    {
        id: "temperature",
        label: "Temperature",
        defaultFrom: "c",
        defaultTo: "f",
        units: [u("c", "Celsius", "°C", 1), u("f", "Fahrenheit", "°F", 1), u("k", "Kelvin", "K", 1)],
    },
    {
        id: "volume",
        label: "Volume",
        defaultFrom: "l",
        defaultTo: "gal-us",
        units: [
            u("ml", "Millilitre", "mL", 0.001),
            u("l", "Litre", "L", 1),
            u("m3", "Cubic metre", "m³", 1000),
            u("tsp-us", "US teaspoon", "tsp", US_GALLON / 768),
            u("tbsp-us", "US tablespoon", "tbsp", US_GALLON / 256),
            u("floz-us", "US fluid ounce", "fl oz", US_GALLON / 128),
            u("cup-us", "US cup", "cup", US_GALLON / 16),
            u("pt-us", "US pint", "pt", US_GALLON / 8),
            u("qt-us", "US quart", "qt", US_GALLON / 4),
            u("gal-us", "US gallon", "gal", US_GALLON),
            u("gal-uk", "Imperial gallon", "imp gal", 4.54609),
            u("ft3", "Cubic foot", "ft³", 28.316846592),
        ],
    },
    {
        id: "area",
        label: "Area",
        defaultFrom: "m2",
        defaultTo: "ft2",
        units: [
            u("mm2", "Square millimetre", "mm²", 0.000001),
            u("cm2", "Square centimetre", "cm²", 0.0001),
            u("m2", "Square metre", "m²", 1),
            u("ha", "Hectare", "ha", 10000),
            u("km2", "Square kilometre", "km²", 1_000_000),
            u("in2", "Square inch", "in²", 0.00064516),
            u("ft2", "Square foot", "ft²", 0.09290304),
            u("yd2", "Square yard", "yd²", 0.83612736),
            u("acre", "Acre", "ac", 4046.8564224),
            u("mi2", "Square mile", "mi²", 2_589_988.110336),
        ],
    },
    {
        id: "speed",
        label: "Speed",
        defaultFrom: "kmh",
        defaultTo: "mph",
        units: [
            u("ms", "Metres per second", "m/s", 1),
            u("kmh", "Kilometres per hour", "km/h", 1000 / 3600),
            u("mph", "Miles per hour", "mph", 1609.344 / 3600),
            u("kn", "Knot", "kn", 1852 / 3600),
            u("fts", "Feet per second", "ft/s", 0.3048),
        ],
    },
    {
        id: "time",
        label: "Time",
        defaultFrom: "h",
        defaultTo: "min",
        units: [
            u("ms", "Millisecond", "ms", 0.001),
            u("s", "Second", "s", 1),
            u("min", "Minute", "min", 60),
            u("h", "Hour", "h", 3600),
            u("d", "Day", "d", 86400),
            u("wk", "Week", "wk", 604800),
            u("yr", "Year (365 days)", "yr", 31_536_000),
        ],
    },
    {
        id: "data",
        label: "Data size",
        defaultFrom: "gb",
        defaultTo: "gib",
        units: [
            u("bit", "Bit", "bit", 0.125),
            u("b", "Byte", "B", 1),
            u("kb", "Kilobyte (1000 B)", "kB", 1e3),
            u("mb", "Megabyte", "MB", 1e6),
            u("gb", "Gigabyte", "GB", 1e9),
            u("tb", "Terabyte", "TB", 1e12),
            u("kib", "Kibibyte (1024 B)", "KiB", 1024),
            u("mib", "Mebibyte", "MiB", 1024 ** 2),
            u("gib", "Gibibyte", "GiB", 1024 ** 3),
            u("tib", "Tebibyte", "TiB", 1024 ** 4),
        ],
    },
];

export function getCategory(id: string): CategoryDef {
    const category = UNIT_CATEGORIES.find((item) => item.id === id);
    if (!category) throw new Error(`Unknown category "${id}". Choose ${UNIT_CATEGORIES.map((item) => item.label.toLowerCase()).join(", ")}.`);
    return category;
}

function getUnit(category: CategoryDef, id: string): UnitDef {
    const unit = category.units.find((item) => item.id === id);
    if (!unit) throw new Error(`"${id}" is not a ${category.label.toLowerCase()} unit.`);
    return unit;
}

function toKelvin(value: number, unit: string): number {
    if (unit === "c") return value + 273.15;
    if (unit === "f") return ((value - 32) * 5) / 9 + 273.15;
    return value;
}

function fromKelvin(kelvin: number, unit: string): number {
    if (unit === "c") return kelvin - 273.15;
    if (unit === "f") return ((kelvin - 273.15) * 9) / 5 + 32;
    return kelvin;
}

/** Parses a user-entered number ("1,234.5", " 2e3 "). Throws on anything else. */
export function parseQuantity(raw: string): number {
    const text = raw.trim().replace(/,/g, "");
    if (!text) throw new Error("Enter a value to convert.");
    const value = Number(text);
    if (!Number.isFinite(value)) throw new Error(`"${raw.trim()}" is not a number.`);
    return value;
}

export function convertUnit(value: number, categoryId: string, fromId: string, toId: string): number {
    if (!Number.isFinite(value)) throw new Error("Enter a finite number.");
    const category = getCategory(categoryId);
    const from = getUnit(category, fromId);
    const to = getUnit(category, toId);
    if (category.id === "temperature") {
        const kelvin = toKelvin(value, from.id);
        if (kelvin < -1e-9) throw new Error("That temperature is below absolute zero (0 K).");
        return fromKelvin(kelvin, to.id);
    }
    if (value < 0) {
        throw new Error(`${category.label} cannot be negative.`);
    }
    return (value * from.factor) / to.factor;
}

/** Up to 10 significant digits, no float noise, no exponent for everyday magnitudes. */
export function formatQuantity(value: number): string {
    if (value === 0 || Object.is(value, -0)) return "0";
    const abs = Math.abs(value);
    if (abs >= 1e15 || abs < 1e-9) return value.toPrecision(10).replace(/\.?0+e/, "e");
    const rounded = Number(value.toPrecision(10));
    return rounded.toLocaleString("en-US", { maximumFractionDigits: 10, useGrouping: true });
}

export interface ConversionResult {
    value: number;
    text: string;
    /** The value in every unit of the category. */
    table: { unit: UnitDef; value: number; text: string }[];
}

export function convertAll(raw: string, categoryId: string, fromId: string, toId: string): ConversionResult {
    const input = parseQuantity(raw);
    const category = getCategory(categoryId);
    const from = getUnit(category, fromId);
    const to = getUnit(category, toId);
    const value = convertUnit(input, category.id, from.id, to.id);
    return {
        value,
        text: `${formatQuantity(input)} ${from.symbol} = ${formatQuantity(value)} ${to.symbol}`,
        table: category.units.map((unit) => {
            const converted = convertUnit(input, category.id, from.id, unit.id);
            return { unit, value: converted, text: formatQuantity(converted) };
        }),
    };
}
