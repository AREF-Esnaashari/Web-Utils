// IPv6 address and subnet arithmetic. Pure string/bigint helpers so the same
// code runs in the browser tool, in tests and in any worker.

const BITS = 128;
const ZERO = BigInt(0);
const ONE = BigInt(1);
const SIXTEEN = BigInt(16);
const MASK16 = BigInt(0xffff);
const ALL_BITS = (ONE << BigInt(BITS)) - ONE;

export interface Ipv6Subnet {
    address: bigint;
    prefix: number;
    network: bigint;
    last: bigint;
    mask: bigint;
    wildcard: bigint;
    hostBits: number;
    total: bigint;
}

function invalid(value: string): never {
    const shown = value.trim();
    throw new Error(shown ? `"${shown}" is not a valid IPv6 address.` : "Enter an IPv6 address.");
}

function parseIpv4(value: string): number[] {
    const parts = value.split(".");
    if (parts.length !== 4) invalid(value);
    for (const part of parts) {
        if (!/^\d{1,3}$/.test(part) || Number(part) > 255) invalid(value);
    }
    return parts.map(Number);
}

function parseGroups(part: string, allowIpv4Tail: boolean): number[] {
    if (part === "") return [];
    const tokens = part.split(":");
    const groups: number[] = [];
    for (let index = 0; index < tokens.length; index++) {
        const token = tokens[index];
        if (!token) invalid(part);
        const isLast = index === tokens.length - 1;
        if (allowIpv4Tail && isLast && token.includes(".")) {
            const octets = parseIpv4(token);
            groups.push((octets[0] << 8) | octets[1], (octets[2] << 8) | octets[3]);
        } else if (/^[0-9a-f]{1,4}$/i.test(token)) {
            groups.push(parseInt(token, 16));
        } else {
            invalid(token);
        }
    }
    return groups;
}

export function parseIpv6(value: string): bigint {
    const address = value.trim();
    if (!address) throw new Error("Enter an IPv6 address.");
    if (address.includes("%")) throw new Error("Zone identifiers (like %eth0) are not supported.");
    if (!address.includes(":")) {
        if (/^(\d{1,3}\.){3}\d{1,3}$/.test(address)) {
            throw new Error(`"${address}" is an IPv4 address. Enter an IPv6 address such as 2001:db8::1.`);
        }
        invalid(address);
    }
    const halves = address.split("::");
    if (halves.length > 2) invalid(address);
    let groups: number[];
    if (halves.length === 2) {
        const left = parseGroups(halves[0], false);
        const right = parseGroups(halves[1], true);
        const zeros = 8 - left.length - right.length;
        if (zeros < 1) invalid(address);
        groups = [...left, ...Array.from({ length: zeros }, () => 0), ...right];
    } else {
        groups = parseGroups(address, true);
        if (groups.length !== 8) invalid(address);
    }
    return groups.reduce((total, group) => (total << SIXTEEN) | BigInt(group), ZERO);
}

export function parseIpv6Cidr(value: string): { address: bigint; prefix: number } {
    const input = value.trim();
    if (!input) throw new Error("Enter an IPv6 address.");
    const parts = input.split("/");
    if (parts.length > 2) {
        throw new Error("Enter one IPv6 address with an optional prefix, like 2001:db8::1/64.");
    }
    const address = parseIpv6(parts[0]);
    let prefix = BITS;
    if (parts.length === 2) {
        const raw = parts[1];
        if (!/^\d{1,3}$/.test(raw) || Number(raw) > BITS) {
            throw new Error(`Prefix length must be a whole number from 0 to ${BITS}.`);
        }
        prefix = Number(raw);
    }
    return { address, prefix };
}

function groupsOf(address: bigint): number[] {
    return Array.from({ length: 8 }, (_, index) => Number((address >> BigInt((7 - index) * 16)) & MASK16));
}

export function formatIpv6(address: bigint): string {
    const groups = groupsOf(address);
    let bestStart = -1;
    let bestLength = 0;
    for (let index = 0; index < groups.length; ) {
        if (groups[index] !== 0) {
            index++;
            continue;
        }
        let end = index;
        while (end < groups.length && groups[end] === 0) end++;
        const length = end - index;
        if (length >= 2 && length > bestLength) {
            bestStart = index;
            bestLength = length;
        }
        index = end;
    }
    const hex = groups.map((group) => group.toString(16));
    if (bestStart < 0) return hex.join(":");
    const left = hex.slice(0, bestStart).join(":");
    const right = hex.slice(bestStart + bestLength).join(":");
    return `${left}::${right}`;
}

export function expandIpv6(address: bigint): string {
    return groupsOf(address)
        .map((group) => group.toString(16).padStart(4, "0"))
        .join(":");
}

export function ipv6Mask(prefix: number): bigint {
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > BITS) {
        throw new Error(`Prefix length must be a whole number from 0 to ${BITS}.`);
    }
    const hostBits = BigInt(BITS - prefix);
    return ALL_BITS ^ ((ONE << hostBits) - ONE);
}

export function calculateIpv6Subnet(value: string): Ipv6Subnet {
    const { address, prefix } = parseIpv6Cidr(value);
    const hostBits = BITS - prefix;
    const mask = ipv6Mask(prefix);
    const wildcard = ALL_BITS ^ mask;
    const network = address & mask;
    return {
        address,
        prefix,
        network,
        last: network | wildcard,
        mask,
        wildcard,
        hostBits,
        total: ONE << BigInt(hostBits),
    };
}

const SPECIAL_RANGES: { base: string; bits: number; label: string }[] = [
    { base: "::", bits: 128, label: "Unspecified" },
    { base: "::1", bits: 128, label: "Loopback" },
    { base: "::ffff:0:0", bits: 96, label: "IPv4-mapped" },
    { base: "64:ff9b::", bits: 96, label: "IPv4/IPv6 translation" },
    { base: "2001:db8::", bits: 32, label: "Documentation" },
    { base: "2001::", bits: 32, label: "Teredo" },
    { base: "2002::", bits: 16, label: "6to4" },
    { base: "fc00::", bits: 7, label: "Unique local" },
    { base: "fe80::", bits: 10, label: "Link-local" },
    { base: "ff00::", bits: 8, label: "Multicast" },
    { base: "2000::", bits: 3, label: "Global unicast" },
];

const MULTICAST_SCOPES: Record<number, string> = {
    0: "reserved",
    1: "interface-local",
    2: "link-local",
    3: "realm-local",
    4: "admin-local",
    5: "site-local",
    8: "organization-local",
    14: "global",
};

function multicastScope(address: bigint): string {
    const scope = Number((address >> BigInt(112)) & BigInt(0xf));
    return MULTICAST_SCOPES[scope] ?? "reserved";
}

export function describeIpv6Address(address: bigint): string {
    for (const range of SPECIAL_RANGES) {
        const mask = ipv6Mask(range.bits);
        if ((address & mask) !== (parseIpv6(range.base) & mask)) continue;
        if (range.label === "Multicast") {
            return `Multicast (ff00::/8), ${multicastScope(address)} scope`;
        }
        return `${range.label} (${range.base}/${range.bits})`;
    }
    return "Reserved or other";
}

function groupDigits(value: bigint): string {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatIpv6Report(value: string): string {
    const subnet = calculateIpv6Subnet(value);
    return [
        `Address: ${formatIpv6(subnet.address)}`,
        `Expanded: ${expandIpv6(subnet.address)}`,
        `Prefix: /${subnet.prefix}`,
        `Network: ${formatIpv6(subnet.network)}/${subnet.prefix}`,
        `Network expanded: ${expandIpv6(subnet.network)}`,
        `First address: ${formatIpv6(subnet.network)}`,
        `Last address: ${formatIpv6(subnet.last)}`,
        `Subnet mask: ${formatIpv6(subnet.mask)}`,
        `Wildcard: ${formatIpv6(subnet.wildcard)}`,
        `Host bits: ${subnet.hostBits}`,
        `Total addresses: ${groupDigits(subnet.total)} (2^${subnet.hostBits})`,
        `Type: ${describeIpv6Address(subnet.address)}`,
    ].join("\n");
}
