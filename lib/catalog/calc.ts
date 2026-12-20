import { calculateTimeCardFromFields } from "@/lib/time-card-calculator";
import { runStopwatchAction } from "@/lib/stopwatch";
import { runTimeCalculator } from "@/lib/time-calculator";
import { convertAll } from "@/lib/unit-convert";
import { formatMarkupResult } from "@/lib/markup-calculator";

const has = (slug: string, ...parts: string[]) => parts.some((part) => slug.includes(part));

function num(fields: Record<string, string>, id: string, fallback?: number): number {
    const raw = fields[id];
    if (raw === undefined || raw === "") {
        if (fallback !== undefined) return fallback;
        throw new Error("Enter numbers to calculate.");
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) throw new Error("Enter valid numbers.");
    return value;
}

function optionalNum(fields: Record<string, string>, id: string, fallback: number): number {
    const raw = fields[id];
    if (raw === undefined || raw === "") return fallback;
    const value = Number(raw);
    return Number.isFinite(value) ? value : fallback;
}

const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function chunkToWords(n: number): string {
    if (n < 20) return ONES[n];
    if (n < 100) return `${TENS[Math.floor(n / 10)]}${n % 10 ? "-" + ONES[n % 10] : ""}`;
    return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? " " + chunkToWords(n % 100) : ""}`;
}

function numberToWords(n: number): string {
    if (n === 0) return "zero";
    const abs = Math.abs(Math.trunc(n));
    const parts: string[] = [];
    const billions = Math.floor(abs / 1_000_000_000);
    const millions = Math.floor((abs % 1_000_000_000) / 1_000_000);
    const thousands = Math.floor((abs % 1_000_000) / 1000);
    const rest = abs % 1000;
    if (billions) parts.push(`${chunkToWords(billions)} billion`);
    if (millions) parts.push(`${chunkToWords(millions)} million`);
    if (thousands) parts.push(`${chunkToWords(thousands)} thousand`);
    if (rest) parts.push(chunkToWords(rest));
    return `${n < 0 ? "minus " : ""}${parts.join(" ")}`;
}

const ROMAN: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

function toRoman(n: number): string {
    let value = Math.min(3999, Math.max(1, Math.floor(n)));
    let out = "";
    for (const [num, glyph] of ROMAN) {
        while (value >= num) {
            out += glyph;
            value -= num;
        }
    }
    return out;
}

export function runCatalogCalc(slug: string, fields: Record<string, string>): string {
    if (slug === "time-card-calculator") return calculateTimeCardFromFields(fields);
    if (slug === "stopwatch") return runStopwatchAction(fields);

    if (slug === "time-calculator") return runTimeCalculator(fields);
    if (has(slug, "todays-date", "cst-time-now", "est-time-now", "pst-time-now", "unix-timestamp", "week-number", "weeks-in-a-year", "world-clock", "stopwatch", "pomodoro")) {
        const now = new Date();
        const unix = Math.floor(now.getTime() / 1000);
        const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
        const week = Math.ceil((((now.getTime() - start.getTime()) / 86400000) + start.getUTCDay() + 1) / 7);
        return [
            `Local: ${now.toString()}`,
            `ISO: ${now.toISOString()}`,
            `Unix: ${unix}`,
            `Week: ${week}`,
        ].join("\n");
    }
    if (has(slug, "dice")) return String(1 + Math.floor(Math.random() * 6));
    if (has(slug, "random-number") || has(slug, "random-picker") || has(slug, "random-team") || has(slug, "random-name")) {
        const a = optionalNum(fields, "a", 1);
        const b = optionalNum(fields, "b", 100);
        const low = Math.min(a, b);
        const high = Math.max(a, b);
        return String(low + Math.floor(Math.random() * (high - low + 1)));
    }
    if (has(slug, "prime-checker")) {
        const n = Math.floor(num(fields, "a"));
        if (n < 2) return `${n} is not prime`;
        for (let i = 2; i * i <= n; i += 1) {
            if (n % i === 0) return `${n} is not prime`;
        }
        return `${n} is prime`;
    }
    if (has(slug, "bmi")) {
        const kg = num(fields, "a");
        const cm = num(fields, "b");
        if (cm <= 0) throw new Error("Height must be greater than 0.");
        const value = kg / ((cm / 100) * (cm / 100));
        return `BMI ${value.toFixed(1)}`;
    }
    if (has(slug, "percentage-change")) {
        const a = num(fields, "a");
        if (a === 0) throw new Error("Starting value cannot be 0.");
        return `${(((num(fields, "b") - a) / a) * 100).toFixed(2)}%`;
    }
    if (has(slug, "percentage")) {
        return `${((num(fields, "a") * num(fields, "b")) / 100).toFixed(4)}`;
    }
    if (has(slug, "markup")) {
        return formatMarkupResult(fields);
    }
    if (has(slug, "tip", "vat", "discount")) {
        const signed = has(slug, "discount") ? -num(fields, "b") : num(fields, "b");
        return (num(fields, "a") * (1 + signed / 100)).toFixed(2);
    }
    if (has(slug, "compound-interest", "sip", "cagr")) {
        return (num(fields, "a") * Math.pow(1 + num(fields, "b") / 100, optionalNum(fields, "c", 1))).toFixed(2);
    }
    if (has(slug, "simple-interest", "loan", "emi", "mortgage")) {
        const principal = num(fields, "a");
        const interest = (principal * num(fields, "b") * optionalNum(fields, "c", 1)) / 100;
        return `Interest ${interest.toFixed(2)}\nTotal ${(principal + interest).toFixed(2)}`;
    }
    if (has(slug, "roi", "margin", "profit")) {
        const a = num(fields, "a");
        if (a === 0) throw new Error("Cost cannot be 0.");
        return `${(((num(fields, "b") - a) / a) * 100).toFixed(2)}%`;
    }
    if (has(slug, "gpa", "grade")) {
        return ((num(fields, "a") / num(fields, "b")) * optionalNum(fields, "c", 4)).toFixed(2);
    }
    if (has(slug, "age", "date-difference", "working-days", "due-date", "countdown", "duration", "relative-time")) {
        const start = Date.parse(fields.a || "");
        if (!Number.isFinite(start)) throw new Error("Enter a start date like 2000-01-01.");
        const end = Date.parse(fields.b || "") || Date.now();
        const days = Math.round((end - start) / 86400000);
        return `${days} days (${(days / 365.25).toFixed(2)} years)`;
    }
    if (has(slug, "add-subtract-days")) {
        const start = new Date(fields.a || "");
        if (Number.isNaN(start.getTime())) throw new Error("Enter a start date like 2000-01-01.");
        start.setDate(start.getDate() + num(fields, "b"));
        return start.toISOString().slice(0, 10);
    }
    if (has(slug, "day-of-week")) {
        const date = new Date(fields.a || "");
        if (Number.isNaN(date.getTime())) throw new Error("Enter a date like 2000-01-01.");
        return date.toLocaleDateString("en-US", { weekday: "long" });
    }
    if (has(slug, "temperature")) {
        const c = num(fields, "a");
        return `${c} °C = ${((c * 9) / 5 + 32).toFixed(2)} °F = ${(c + 273.15).toFixed(2)} K`;
    }
    if (has(slug, "factorial")) {
        const n = Math.min(170, Math.max(0, Math.floor(num(fields, "a"))));
        let value = 1;
        for (let i = 2; i <= n; i += 1) value *= i;
        return String(value);
    }
    if (has(slug, "gcd") || has(slug, "lcm")) {
        let x = Math.abs(Math.floor(num(fields, "a")));
        let y = Math.abs(Math.floor(num(fields, "b")));
        const a = x;
        const b = y;
        while (y) [x, y] = [y, x % y];
        const gcd = x || 1;
        if (has(slug, "lcm")) return String(Math.abs(a * b) / gcd);
        return String(gcd);
    }
    if (has(slug, "modulo")) return String(num(fields, "a") % num(fields, "b"));
    if (has(slug, "exponent") || has(slug, "logarithm")) {
        if (has(slug, "logarithm")) return Math.log(num(fields, "a")) / Math.log(optionalNum(fields, "b", 10)) + "";
        return (num(fields, "a") ** optionalNum(fields, "b", 2)).toString();
    }
    if (has(slug, "circle") || has(slug, "shape-area")) {
        const r = num(fields, "a");
        return `Area ${(Math.PI * r * r).toFixed(4)}\nCircumference ${(2 * Math.PI * r).toFixed(4)}`;
    }
    if (has(slug, "triangle")) {
        const parseSide = (id: string): number | null => {
            const raw = fields[id];
            if (raw === undefined || raw.trim() === "") return null;
            const value = Number(raw);
            return Number.isFinite(value) ? value : null;
        };
        const a = parseSide("a");
        const b = parseSide("b");
        const c = parseSide("c");
        if (a === null || b === null || c === null) {
            return "Error: All sides must be valid numbers.";
        }
        if (a <= 0 || b <= 0 || c <= 0) {
            return "Error: Sides must be positive numbers.";
        }
        if (a + b <= c || a + c <= b || b + c <= a) {
            return "Error: Invalid triangle sides. The sum of any two sides must be greater than the third side.";
        }
        const s = (a + b + c) / 2;
        const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        return `Area ${area.toFixed(4)}`;
    }
    if (has(slug, "aspect-ratio") || has(slug, "ratio") || has(slug, "proportion")) {
        const a = num(fields, "a");
        const b = num(fields, "b");
        const c = optionalNum(fields, "c", 0);
        if (c) return ((c * b) / a).toFixed(4);
        return `${a}:${b}`;
    }
    if (has(slug, "ohms")) {
        const v = num(fields, "a");
        const r = num(fields, "b");
        if (r === 0) throw new Error("Resistance cannot be 0.");
        return `I = ${(v / r).toFixed(4)} A`;
    }
    if (has(slug, "number-to-words") || has(slug, "amount-in-words")) return numberToWords(num(fields, "a"));
    if (has(slug, "roman")) return toRoman(num(fields, "a"));
    if (has(slug, "number-base")) {
        const value = Math.floor(num(fields, "a"));
        const base = Math.min(36, Math.max(2, Math.floor(optionalNum(fields, "b", 16))));
        return value.toString(base);
    }
    if (has(slug, "rounding") || has(slug, "significant")) {
        const value = num(fields, "a");
        const places = Math.max(0, Math.floor(optionalNum(fields, "b", 2)));
        return value.toFixed(places);
    }
    if (has(slug, "data-size")) {
        const bytes = num(fields, "a");
        return `${(bytes / 1024).toFixed(2)} KiB\n${(bytes / 1048576).toFixed(2)} MiB`;
    }
    if (has(slug, "unit-converter")) {
        return convertAll(fields.value ?? fields.a ?? "", fields.category || "length", fields.from || "km", fields.to || "mi").text;
    }
    if (has(slug, "length-converter") || has(slug, "area-converter") || has(slug, "volume-converter") || has(slug, "weight-converter") || has(slug, "speed-converter")) {
        const a = num(fields, "a");
        const factor = optionalNum(fields, "b", 0.001);
        return `${a} → ${(a * factor).toPrecision(6)}`;
    }
    if (has(slug, "calorie") || has(slug, "body-fat")) {
        const weight = num(fields, "a");
        const height = num(fields, "b");
        const years = optionalNum(fields, "c", 30);
        return `BMR estimate ${(10 * weight + 6.25 * height - 5 * years + 5).toFixed(0)} kcal`;
    }
    if (has(slug, "split-bill") || has(slug, "unit-price")) {
        const a = num(fields, "a");
        const b = num(fields, "b");
        if (b === 0) throw new Error("Count cannot be 0.");
        return (a / b).toFixed(2);
    }
    if (has(slug, "rule-of-72")) {
        const rate = num(fields, "a");
        if (rate === 0) throw new Error("Rate cannot be 0.");
        return `${(72 / rate).toFixed(2)} years`;
    }
    if (has(slug, "permutation") || has(slug, "combination")) {
        const n = Math.floor(num(fields, "a"));
        const r = Math.floor(num(fields, "b"));
        const fact = (k: number) => {
            let v = 1;
            for (let i = 2; i <= k; i += 1) v *= i;
            return v;
        };
        if (has(slug, "combination")) return String(fact(n) / (fact(r) * fact(n - r)));
        return String(fact(n) / fact(n - r));
    }
    if (has(slug, "quadratic")) {
        const a = num(fields, "a");
        const b = num(fields, "b");
        const c = optionalNum(fields, "c", 0);
        const disc = b * b - 4 * a * c;
        if (disc < 0) return "No real roots";
        const root = Math.sqrt(disc);
        return `${(-b + root) / (2 * a)}\n${(-b - root) / (2 * a)}`;
    }
    if (has(slug, "linear-equation")) {
        const a = num(fields, "a");
        if (a === 0) throw new Error("Coefficient cannot be 0.");
        return `x = ${(-optionalNum(fields, "c", 0) / a).toFixed(4)}`;
    }
    if (Number.isFinite(Number(fields.a)) && Number.isFinite(Number(fields.b)) && fields.a !== "" && fields.b !== "") {
        return String(Number(fields.a) + Number(fields.b));
    }
    if (Number.isFinite(Number(fields.a)) && fields.a !== "") return String(Number(fields.a));
    throw new Error("Enter numbers to calculate.");
}
