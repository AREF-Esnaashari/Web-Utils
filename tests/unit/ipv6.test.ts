import { describe, expect, it } from "vitest";
import {
    calculateIpv6Subnet,
    describeIpv6Address,
    expandIpv6,
    formatIpv6,
    formatIpv6Report,
    parseIpv6,
    parseIpv6Cidr,
} from "@/lib/ipv6";

describe("IPv6 parsing and formatting", () => {
    it("parses full, compressed and mixed forms", () => {
        expect(formatIpv6(parseIpv6("2001:0db8:0000:0000:0000:0000:0000:0001"))).toBe("2001:db8::1");
        expect(formatIpv6(parseIpv6("2001:DB8::1"))).toBe("2001:db8::1");
        expect(formatIpv6(parseIpv6("::"))).toBe("::");
        expect(formatIpv6(parseIpv6("::1"))).toBe("::1");
        expect(formatIpv6(parseIpv6("1::"))).toBe("1::");
        expect(formatIpv6(parseIpv6(" 2001:db8::1 "))).toBe("2001:db8::1");
    });

    it("compresses the longest zero run and prefers the leftmost on a tie", () => {
        expect(formatIpv6(parseIpv6("2001:db8:0:0:1:0:0:1"))).toBe("2001:db8::1:0:0:1");
        expect(formatIpv6(parseIpv6("2001:db8:0:0:1:0:0:0"))).toBe("2001:db8:0:0:1::");
        expect(formatIpv6(parseIpv6("2001:0:0:1:0:0:0:1"))).toBe("2001:0:0:1::1");
    });

    it("expands addresses to eight four-digit groups", () => {
        expect(expandIpv6(parseIpv6("2001:db8::1"))).toBe("2001:0db8:0000:0000:0000:0000:0000:0001");
        expect(expandIpv6(parseIpv6("::"))).toBe("0000:0000:0000:0000:0000:0000:0000:0000");
    });

    it("accepts an IPv4 tail", () => {
        expect(formatIpv6(parseIpv6("::ffff:192.0.2.128"))).toBe("::ffff:c000:280");
        expect(expandIpv6(parseIpv6("::ffff:192.0.2.128"))).toBe("0000:0000:0000:0000:0000:ffff:c000:0280");
        expect(formatIpv6(parseIpv6("64:ff9b::1.2.3.4"))).toBe("64:ff9b::102:304");
        expect(formatIpv6(parseIpv6("1:2:3:4:5:6:1.2.3.4"))).toBe("1:2:3:4:5:6:102:304");
    });

    it("rejects invalid addresses with clear errors", () => {
        expect(() => parseIpv6("")).toThrow("Enter an IPv6 address.");
        expect(() => parseIpv6("1:2:3:4:5:6:7")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("1:2:3:4:5:6:7:8:9")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("1::2::3")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6(":::1")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("2001:db8::g")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("12345::1")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("::ffff:999.0.0.1")).toThrow("not a valid IPv6 address");
        expect(() => parseIpv6("fe80::1%eth0")).toThrow("Zone identifiers");
        expect(() => parseIpv6("192.168.1.1")).toThrow("is an IPv4 address");
    });

    it("parses an optional prefix and defaults to /128", () => {
        expect(parseIpv6Cidr("2001:db8::1")).toMatchObject({ prefix: 128 });
        expect(parseIpv6Cidr("2001:db8::1/64").prefix).toBe(64);
        expect(parseIpv6Cidr("::/0").prefix).toBe(0);
        expect(() => parseIpv6Cidr("2001:db8::1/129")).toThrow("Prefix length");
        expect(() => parseIpv6Cidr("2001:db8::1/-1")).toThrow("Prefix length");
        expect(() => parseIpv6Cidr("2001:db8::1/abc")).toThrow("Prefix length");
        expect(() => parseIpv6Cidr("2001:db8::1/64/64")).toThrow("one IPv6 address");
    });
});

describe("IPv6 subnet calculation", () => {
    it("calculates a /64 network", () => {
        const subnet = calculateIpv6Subnet("2001:db8:abcd:1234::1/64");
        expect(formatIpv6(subnet.network)).toBe("2001:db8:abcd:1234::");
        expect(formatIpv6(subnet.last)).toBe("2001:db8:abcd:1234:ffff:ffff:ffff:ffff");
        expect(formatIpv6(subnet.mask)).toBe("ffff:ffff:ffff:ffff::");
        expect(formatIpv6(subnet.wildcard)).toBe("::ffff:ffff:ffff:ffff");
        expect(subnet.hostBits).toBe(64);
        expect(subnet.total).toBe(BigInt("18446744073709551616"));
    });

    it("handles the /0 and /128 boundaries", () => {
        const all = calculateIpv6Subnet("2001:db8::1/0");
        expect(formatIpv6(all.network)).toBe("::");
        expect(formatIpv6(all.last)).toBe("ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff");
        expect(formatIpv6(all.mask)).toBe("::");
        expect(all.total).toBe(BigInt("340282366920938463463374607431768211456"));

        const single = calculateIpv6Subnet("2001:db8::1/128");
        expect(formatIpv6(single.network)).toBe("2001:db8::1");
        expect(formatIpv6(single.last)).toBe("2001:db8::1");
        expect(formatIpv6(single.mask)).toBe("ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff");
        expect(formatIpv6(single.wildcard)).toBe("::");
        expect(single.total).toBe(BigInt(1));

        const pair = calculateIpv6Subnet("2001:db8::1/127");
        expect(formatIpv6(pair.network)).toBe("2001:db8::");
        expect(formatIpv6(pair.last)).toBe("2001:db8::1");
        expect(pair.total).toBe(BigInt(2));
    });

    it("masks host bits out of the network address", () => {
        expect(formatIpv6(calculateIpv6Subnet("2001:db8::1234:5678/48").network)).toBe("2001:db8::");
        expect(formatIpv6(calculateIpv6Subnet("fd00:1234:5678:9abc::1/32").network)).toBe("fd00:1234::");
    });

    it("formats the full report", () => {
        const report = formatIpv6Report("2001:db8::1/64");
        expect(report).toContain("Address: 2001:db8::1");
        expect(report).toContain("Expanded: 2001:0db8:0000:0000:0000:0000:0000:0001");
        expect(report).toContain("Prefix: /64");
        expect(report).toContain("Network: 2001:db8::/64");
        expect(report).toContain("First address: 2001:db8::");
        expect(report).toContain("Last address: 2001:db8::ffff:ffff:ffff:ffff");
        expect(report).toContain("Subnet mask: ffff:ffff:ffff:ffff::");
        expect(report).toContain("Wildcard: ::ffff:ffff:ffff:ffff");
        expect(report).toContain("Host bits: 64");
        expect(report).toContain("Total addresses: 18,446,744,073,709,551,616 (2^64)");
        expect(report).toContain("Type: Documentation (2001:db8::/32)");
    });
});

describe("IPv6 address types", () => {
    const type = (value: string) => describeIpv6Address(parseIpv6(value));

    it("classifies special and unicast addresses", () => {
        expect(type("::")).toBe("Unspecified (::/128)");
        expect(type("::1")).toBe("Loopback (::1/128)");
        expect(type("::ffff:192.0.2.1")).toBe("IPv4-mapped (::ffff:0:0/96)");
        expect(type("64:ff9b::1.2.3.4")).toBe("IPv4/IPv6 translation (64:ff9b::/96)");
        expect(type("2001:db8::1")).toBe("Documentation (2001:db8::/32)");
        expect(type("2001::1")).toBe("Teredo (2001::/32)");
        expect(type("2002::1")).toBe("6to4 (2002::/16)");
        expect(type("fd00::1")).toBe("Unique local (fc00::/7)");
        expect(type("fe80::1")).toBe("Link-local (fe80::/10)");
        expect(type("2001:4860:4860::8888")).toBe("Global unicast (2000::/3)");
        expect(type("4000::1")).toBe("Reserved or other");
    });

    it("reports multicast scopes", () => {
        expect(type("ff02::1")).toBe("Multicast (ff00::/8), link-local scope");
        expect(type("ff05::1")).toBe("Multicast (ff00::/8), site-local scope");
        expect(type("ff0e::1")).toBe("Multicast (ff00::/8), global scope");
        expect(type("ff00::1")).toBe("Multicast (ff00::/8), reserved scope");
    });
});
