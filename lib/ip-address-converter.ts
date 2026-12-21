// IPv4 and IPv6 format converter. Pure string/bigint helpers so the same logic
// runs in the browser UI, the catalog runner and unit tests.

import { describeIpv6Address, expandIpv6, formatIpv6, parseIpv6 } from "@/lib/ipv6";

export type IpInputMode =
    | "auto"
    | "ipv4-dotted"
    | "ipv4-decimal"
    | "ipv4-hex"
    | "ipv4-binary"
    | "ipv4-octal"
    | "ipv6"
    | "ipv6-decimal"
    | "ipv6-hex";

export interface IpConversionField {
    label: string;
    value: string;
    mono?: boolean;
}

export interface IpConversionResult {
    version: "IPv4" | "IPv6";
    detectedFormat: string;
    normalized: string;
    scope: string;
    fields: IpConversionField[];
}

const ZERO = BigInt(0);
const MAX_IPV4 = 0xffffffff;
const MAX_IPV6 = (BigInt(1) << BigInt(128)) - BigInt(1);
const IPV4_MAPPED_PREFIX = BigInt("0xffff00000000");
const IPV4_MAPPED_MASK = ((BigInt(1) << BigInt(96)) - BigInt(1)) << BigInt(32);
const NAT64_PREFIX = BigInt("0x0064ff9b000000000000000000000000");
const SIX_TO_FOUR_PREFIX = BigInt("0x20020000000000000000000000000000");
const SIX_TO_FOUR_MASK = BigInt("0xffff0000000000000000000000000000");

function intToIpv4(value: number): string {
    return [
        (value >>> 24) & 0xff,
        (value >>> 16) & 0xff,
        (value >>> 8) & 0xff,
        value & 0xff,
    ].join(".");
}

function octetsOfIpv4(value: number): number[] {
    return [
        (value >>> 24) & 0xff,
        (value >>> 16) & 0xff,
        (value >>> 8) & 0xff,
        value & 0xff,
    ];
}

function parseIpv4Dotted(raw: string): number {
    const parts = raw.split(".");
    if (parts.length !== 4) {
        throw new Error(`"${raw}" is not a valid IPv4 address. Use four octets from 0 to 255.`);
    }
    let result = 0;
    for (const part of parts) {
        if (part.length > 1 && part.startsWith("0") && /^\d+$/.test(part)) {
            throw new Error(`Ambiguous leading zero in octet "${part}". Choose IPv4 octal mode if this is octal, or remove leading zeros for decimal.`);
        }
        if (!/^\d{1,3}$/.test(part)) {
            throw new Error(`"${part}" is not a valid IPv4 octet. Use digits 0 to 255.`);
        }
        const n = Number(part);
        if (n < 0 || n > 255) {
            throw new Error(`IPv4 octet "${part}" is out of range (0 to 255).`);
        }
        result = ((result << 8) | n) >>> 0;
    }
    return result;
}

function parseIpv4Octal(raw: string): number {
    if (raw.includes(".")) {
        const parts = raw.split(".");
        if (parts.length !== 4) {
            throw new Error(`"${raw}" is not a valid dotted octal IPv4 address.`);
        }
        let result = 0;
        for (const part of parts) {
            const clean = part.replace(/^0o/i, "");
            if (!/^[0-7]{1,4}$/.test(clean)) {
                throw new Error(`"${part}" is not a valid octal IPv4 octet.`);
            }
            const n = parseInt(clean, 8);
            if (n > 255) {
                throw new Error(`Octal octet "${part}" (${n}) exceeds 255.`);
            }
            result = ((result << 8) | n) >>> 0;
        }
        return result;
    }
    const clean = raw.replace(/^0o/i, "");
    if (!/^[0-7]+$/.test(clean)) {
        throw new Error(`"${raw}" is not a valid octal IPv4 value.`);
    }
    const value = BigInt(`0o${clean}`);
    if (value < ZERO || value > BigInt(MAX_IPV4)) {
        throw new Error("IPv4 octal value must be between 0 and 0o37777777777.");
    }
    return Number(value);
}

function parseIpv4Decimal(raw: string): number {
    if (!/^\d+$/.test(raw)) {
        throw new Error(`"${raw}" is not a valid decimal IPv4 integer.`);
    }
    const value = BigInt(raw);
    if (value < ZERO || value > BigInt(MAX_IPV4)) {
        throw new Error(`IPv4 decimal integer must be between 0 and ${MAX_IPV4}.`);
    }
    return Number(value);
}

function parseIpv4Hex(raw: string): number {
    if (raw.includes(".")) {
        const parts = raw.split(".");
        if (parts.length !== 4) {
            throw new Error(`"${raw}" is not a valid dotted hexadecimal IPv4 address.`);
        }
        let result = 0;
        for (const part of parts) {
            const clean = part.replace(/^0x/i, "");
            if (!/^[0-9a-f]{1,2}$/i.test(clean)) {
                throw new Error(`"${part}" is not a valid hex IPv4 octet (00 to ff).`);
            }
            result = ((result << 8) | parseInt(clean, 16)) >>> 0;
        }
        return result;
    }
    const clean = raw.replace(/^0x/i, "").replace(/[\s_]/g, "");
    if (!/^[0-9a-f]{1,8}$/i.test(clean)) {
        throw new Error(`"${raw}" is not a valid 32-bit hexadecimal IPv4 value.`);
    }
    return parseInt(clean, 16) >>> 0;
}

function parseIpv4Binary(raw: string): number {
    const clean = raw.replace(/^0b/i, "");
    if (clean.includes(".") || /\s/.test(clean)) {
        const parts = clean.trim().split(/[.\s]+/);
        if (parts.length !== 4) {
            throw new Error(`"${raw}" must have 4 binary octets (for example 11000000.10101000.00000001.00000001).`);
        }
        let result = 0;
        for (const part of parts) {
            if (!/^[01]{1,8}$/.test(part)) {
                throw new Error(`"${part}" is not a valid 8-bit binary octet.`);
            }
            result = ((result << 8) | parseInt(part, 2)) >>> 0;
        }
        return result;
    }
    if (!/^[01]{1,32}$/.test(clean)) {
        throw new Error(`"${raw}" is not a valid 32-bit binary IPv4 value.`);
    }
    return parseInt(clean, 2) >>> 0;
}

function parseIpv6Decimal(raw: string): bigint {
    if (!/^\d+$/.test(raw)) {
        throw new Error(`"${raw}" is not a valid decimal IPv6 integer.`);
    }
    const value = BigInt(raw);
    if (value < ZERO || value > MAX_IPV6) {
        throw new Error("IPv6 decimal integer must be between 0 and 2^128 - 1.");
    }
    return value;
}

function parseIpv6Hex(raw: string): bigint {
    const clean = raw.replace(/^0x/i, "").replace(/[\s_]/g, "");
    if (!/^[0-9a-f]{1,32}$/i.test(clean)) {
        throw new Error(`"${raw}" is not a valid 128-bit hexadecimal IPv6 value.`);
    }
    return BigInt(`0x${clean}`);
}

const IPV4_RANGES: { base: number; prefix: number; label: string }[] = [
    { base: 0x00000000, prefix: 8, label: "Unspecified / Current network (0.0.0.0/8)" },
    { base: 0x0a000000, prefix: 8, label: "Private — RFC 1918 (10.0.0.0/8)" },
    { base: 0x64400000, prefix: 10, label: "Shared / CGNAT — RFC 6598 (100.64.0.0/10)" },
    { base: 0x7f000000, prefix: 8, label: "Loopback (127.0.0.0/8)" },
    { base: 0xa9fe0000, prefix: 16, label: "Link-local (169.254.0.0/16)" },
    { base: 0xac100000, prefix: 12, label: "Private — RFC 1918 (172.16.0.0/12)" },
    { base: 0xc0000000, prefix: 24, label: "IETF Protocol Assignments (192.0.0.0/24)" },
    { base: 0xc0000200, prefix: 24, label: "Documentation — TEST-NET-1 (192.0.2.0/24)" },
    { base: 0xc0a80000, prefix: 16, label: "Private — RFC 1918 (192.168.0.0/16)" },
    { base: 0xc6120000, prefix: 15, label: "Benchmarking (198.18.0.0/15)" },
    { base: 0xc6336400, prefix: 24, label: "Documentation — TEST-NET-2 (198.51.100.0/24)" },
    { base: 0xcb007100, prefix: 24, label: "Documentation — TEST-NET-3 (203.0.113.0/24)" },
    { base: 0xe0000000, prefix: 4, label: "Multicast (224.0.0.0/4)" },
    { base: 0xffffffff, prefix: 32, label: "Limited broadcast (255.255.255.255/32)" },
    { base: 0xf0000000, prefix: 4, label: "Reserved for future use (240.0.0.0/4)" },
];

export function describeIpv4Address(value: number): string {
    const unsigned = value >>> 0;
    for (const range of IPV4_RANGES) {
        const mask = range.prefix === 0 ? 0 : (0xffffffff << (32 - range.prefix)) >>> 0;
        if (((unsigned & mask) >>> 0) === ((range.base & mask) >>> 0)) {
            return range.label;
        }
    }
    return "Public / Global unicast";
}

function ipv4Result(value: number, detectedFormat: string): IpConversionResult {
    const unsigned = value >>> 0;
    const octets = octetsOfIpv4(unsigned);
    const dotted = octets.join(".");
    const hexRaw = unsigned.toString(16).padStart(8, "0");
    const dottedHex = octets.map((octet) => `0x${octet.toString(16).padStart(2, "0")}`).join(".");
    const binOctets = octets.map((octet) => octet.toString(2).padStart(8, "0"));
    const dottedOctal = octets.map((octet) => `0${octet.toString(8).padStart(3, "0")}`).join(".");
    const intOctal = `0o${unsigned.toString(8)}`;
    const reversePtr = `${[...octets].reverse().join(".")}.in-addr.arpa`;
    const mappedIpv6 = IPV4_MAPPED_PREFIX | BigInt(unsigned);
    const sixToFour = SIX_TO_FOUR_PREFIX | (BigInt(unsigned) << BigInt(80));
    const scope = describeIpv4Address(unsigned);

    return {
        version: "IPv4",
        detectedFormat,
        normalized: dotted,
        scope,
        fields: [
            { label: "Dotted decimal", value: dotted, mono: true },
            { label: "Decimal (uint32)", value: String(unsigned), mono: true },
            { label: "Hexadecimal", value: `0x${hexRaw}`, mono: true },
            { label: "Dotted hex", value: dottedHex, mono: true },
            { label: "Binary (dotted)", value: binOctets.join("."), mono: true },
            { label: "Binary (32-bit)", value: binOctets.join(""), mono: true },
            { label: "Octal (integer)", value: intOctal, mono: true },
            { label: "Octal (dotted)", value: dottedOctal, mono: true },
            { label: "Reverse DNS (PTR)", value: reversePtr, mono: true },
            { label: "IPv4-mapped IPv6", value: formatIpv6(mappedIpv6), mono: true },
            { label: "IPv4-mapped (expanded)", value: expandIpv6(mappedIpv6), mono: true },
            { label: "6to4 prefix", value: `${formatIpv6(sixToFour)}/48`, mono: true },
            { label: "Address scope", value: scope },
        ],
    };
}

function ipv6Result(value: bigint, detectedFormat: string): IpConversionResult {
    const compressed = formatIpv6(value);
    const expanded = expandIpv6(value);
    const hexRaw = value.toString(16).padStart(32, "0");
    const binRaw = value.toString(2).padStart(128, "0");
    const binGrouped = binRaw.match(/.{1,16}/g)?.join(":") ?? binRaw;
    const reversePtr = `${hexRaw.split("").reverse().join(".")}.ip6.arpa`;
    const scope = describeIpv6Address(value);

    const fields: IpConversionField[] = [
        { label: "Compressed (RFC 5952)", value: compressed, mono: true },
        { label: "Expanded", value: expanded, mono: true },
        { label: "Decimal (uint128)", value: value.toString(10), mono: true },
        { label: "Hexadecimal", value: `0x${hexRaw}`, mono: true },
        { label: "Binary (grouped)", value: binGrouped, mono: true },
        { label: "Reverse DNS (PTR)", value: reversePtr, mono: true },
    ];

    if ((value & IPV4_MAPPED_MASK) === IPV4_MAPPED_PREFIX) {
        const embedded = Number(value & BigInt(MAX_IPV4));
        fields.push({ label: "Embedded IPv4 (mapped)", value: intToIpv4(embedded), mono: true });
    } else if ((value & IPV4_MAPPED_MASK) === NAT64_PREFIX) {
        const embedded = Number(value & BigInt(MAX_IPV4));
        fields.push({ label: "Embedded IPv4 (NAT64)", value: intToIpv4(embedded), mono: true });
    } else if ((value & SIX_TO_FOUR_MASK) === SIX_TO_FOUR_PREFIX) {
        const embedded = Number((value >> BigInt(80)) & BigInt(MAX_IPV4));
        fields.push({ label: "Embedded IPv4 (6to4)", value: intToIpv4(embedded), mono: true });
    }

    fields.push({ label: "Address scope", value: scope });

    return {
        version: "IPv6",
        detectedFormat,
        normalized: compressed,
        scope,
        fields,
    };
}

export function convertIpAddress(input: string, mode: IpInputMode = "auto"): IpConversionResult {
    const raw = input.trim();
    if (!raw) {
        throw new Error("Enter an IPv4 or IPv6 address (for example 192.168.1.1, 3232235777, 0xc0a80101, or 2001:db8::1).");
    }

    switch (mode) {
        case "ipv4-dotted":
            return ipv4Result(parseIpv4Dotted(raw), "IPv4 dotted decimal");
        case "ipv4-decimal":
            return ipv4Result(parseIpv4Decimal(raw), "IPv4 decimal integer");
        case "ipv4-hex":
            return ipv4Result(parseIpv4Hex(raw), "IPv4 hexadecimal");
        case "ipv4-binary":
            return ipv4Result(parseIpv4Binary(raw), "IPv4 binary");
        case "ipv4-octal":
            return ipv4Result(parseIpv4Octal(raw), "IPv4 octal");
        case "ipv6":
            return ipv6Result(parseIpv6(raw), "IPv6");
        case "ipv6-decimal":
            return ipv6Result(parseIpv6Decimal(raw), "IPv6 decimal integer");
        case "ipv6-hex":
            return ipv6Result(parseIpv6Hex(raw), "IPv6 hexadecimal");
        case "auto":
            break;
    }

    if (raw.includes(":")) {
        return ipv6Result(parseIpv6(raw), "IPv6");
    }
    if (/^0x/i.test(raw)) {
        const clean = raw.slice(2).replace(/[\s_]/g, "");
        if (clean.includes(".")) {
            return ipv4Result(parseIpv4Hex(raw), "IPv4 dotted hex");
        }
        if (clean.length > 8) {
            return ipv6Result(parseIpv6Hex(raw), "IPv6 hexadecimal");
        }
        return ipv4Result(parseIpv4Hex(raw), "IPv4 hexadecimal");
    }
    if (/^0b/i.test(raw)) {
        return ipv4Result(parseIpv4Binary(raw), "IPv4 binary");
    }
    if (/^0o/i.test(raw)) {
        return ipv4Result(parseIpv4Octal(raw), "IPv4 octal");
    }
    if (/^[01]{8}([.\s]+[01]{8}){3}$/.test(raw) || /^[01]{32}$/.test(raw)) {
        return ipv4Result(parseIpv4Binary(raw), "IPv4 binary");
    }
    if (raw.includes(".")) {
        const parts = raw.split(".");
        if (parts.length === 4 && parts.some((p) => /^0o/i.test(p))) {
            return ipv4Result(parseIpv4Octal(raw), "IPv4 dotted octal");
        }
        if (parts.length === 4 && parts.some((p) => /^0x/i.test(p) || /[a-f]/i.test(p))) {
            return ipv4Result(parseIpv4Hex(raw), "IPv4 dotted hex");
        }
        return ipv4Result(parseIpv4Dotted(raw), "IPv4 dotted decimal");
    }
    if (/^\d+$/.test(raw)) {
        const value = BigInt(raw);
        if (value <= BigInt(MAX_IPV4)) {
            return ipv4Result(Number(value), "IPv4 decimal integer");
        }
        if (value <= MAX_IPV6) {
            return ipv6Result(value, "IPv6 decimal integer");
        }
        throw new Error("Integer value exceeds the 128-bit IPv6 maximum (2^128 - 1).");
    }
    if (/^[0-9a-f]{8}$/i.test(raw)) {
        return ipv4Result(parseIpv4Hex(raw), "IPv4 hexadecimal");
    }
    if (/^[0-9a-f]{32}$/i.test(raw)) {
        return ipv6Result(parseIpv6Hex(raw), "IPv6 hexadecimal");
    }

    throw new Error(`Could not recognize "${raw}" as an IPv4 or IPv6 format. Choose an input format explicitly or try 192.168.1.1.`);
}

export function formatIpConversionReport(input: string, mode: IpInputMode = "auto"): string {
    const result = convertIpAddress(input, mode);
    const lines = [`Version: ${result.version}`, `Detected format: ${result.detectedFormat}`];
    for (const field of result.fields) {
        lines.push(`${field.label}: ${field.value}`);
    }
    return lines.join("\n");
}
