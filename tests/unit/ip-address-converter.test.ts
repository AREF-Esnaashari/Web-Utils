import { describe, expect, it } from "vitest";
import {
    convertIpAddress,
    describeIpv4Address,
    formatIpConversionReport,
} from "@/lib/ip-address-converter";

function field(result: ReturnType<typeof convertIpAddress>, label: string): string | undefined {
    return result.fields.find((item) => item.label === label)?.value;
}

describe("convertIpAddress — IPv4", () => {
    it("converts dotted-decimal IPv4 to all formats", () => {
        const result = convertIpAddress("192.168.1.1");
        expect(result.version).toBe("IPv4");
        expect(result.detectedFormat).toBe("IPv4 dotted decimal");
        expect(field(result, "Dotted decimal")).toBe("192.168.1.1");
        expect(field(result, "Decimal (uint32)")).toBe("3232235777");
        expect(field(result, "Hexadecimal")).toBe("0xc0a80101");
        expect(field(result, "Dotted hex")).toBe("0xc0.0xa8.0x01.0x01");
        expect(field(result, "Binary (dotted)")).toBe("11000000.10101000.00000001.00000001");
        expect(field(result, "Binary (32-bit)")).toBe("11000000101010000000000100000001");
        expect(field(result, "Octal (integer)")).toBe("0o30052000401");
        expect(field(result, "Octal (dotted)")).toBe("0300.0250.0001.0001");
        expect(field(result, "Reverse DNS (PTR)")).toBe("1.1.168.192.in-addr.arpa");
        expect(field(result, "IPv4-mapped IPv6")).toBe("::ffff:c0a8:101");
        expect(field(result, "IPv4-mapped (expanded)")).toBe("0000:0000:0000:0000:0000:ffff:c0a8:0101");
        expect(field(result, "6to4 prefix")).toBe("2002:c0a8:101::/48");
        expect(field(result, "Address scope")).toContain("Private");
    });

    it("auto-detects decimal, hex, binary, and octal IPv4 inputs", () => {
        expect(convertIpAddress("3232235777").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("0xc0a80101").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("c0a80101").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("0xc0.0xa8.0x01.0x01").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("0b11000000101010000000000100000001").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("11000000.10101000.00000001.00000001").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("0o30052000401").normalized).toBe("192.168.1.1");
        expect(convertIpAddress("0o300.0o250.0o001.0o001").normalized).toBe("192.168.1.1");
    });

    it("handles IPv4 boundaries 0.0.0.0 and 255.255.255.255", () => {
        const min = convertIpAddress("0");
        expect(min.normalized).toBe("0.0.0.0");
        expect(field(min, "Hexadecimal")).toBe("0x00000000");

        const max = convertIpAddress("4294967295");
        expect(max.normalized).toBe("255.255.255.255");
        expect(field(max, "Hexadecimal")).toBe("0xffffffff");
        expect(field(max, "Address scope")).toContain("broadcast");
    });

    it("classifies IPv4 address scopes accurately", () => {
        expect(describeIpv4Address(0x0a000001)).toContain("Private");
        expect(describeIpv4Address(0xac100001)).toContain("Private");
        expect(describeIpv4Address(0xc0a80101)).toContain("Private");
        expect(describeIpv4Address(0x7f000001)).toContain("Loopback");
        expect(describeIpv4Address(0xa9fe0101)).toContain("Link-local");
        expect(describeIpv4Address(0x64400001)).toContain("CGNAT");
        expect(describeIpv4Address(0xe0000001)).toContain("Multicast");
        expect(describeIpv4Address(0x08080808)).toBe("Public / Global unicast");
    });

    it("supports explicit IPv4 input modes", () => {
        expect(convertIpAddress("127.0.0.1", "ipv4-dotted").normalized).toBe("127.0.0.1");
        expect(convertIpAddress("2130706433", "ipv4-decimal").normalized).toBe("127.0.0.1");
        expect(convertIpAddress("7f000001", "ipv4-hex").normalized).toBe("127.0.0.1");
        expect(convertIpAddress("1010", "ipv4-binary").normalized).toBe("0.0.0.10");
        expect(convertIpAddress("0177.0.0.1", "ipv4-octal").normalized).toBe("127.0.0.1");
        expect(convertIpAddress("0300.0250.0001.0001", "ipv4-octal").normalized).toBe("192.168.1.1");
    });
});

describe("convertIpAddress — IPv6", () => {
    it("converts IPv6 addresses and includes PTR, binary, decimal and hex", () => {
        const result = convertIpAddress("2001:0db8::1");
        expect(result.version).toBe("IPv6");
        expect(field(result, "Compressed (RFC 5952)")).toBe("2001:db8::1");
        expect(field(result, "Expanded")).toBe("2001:0db8:0000:0000:0000:0000:0000:0001");
        expect(field(result, "Hexadecimal")).toBe("0x20010db8000000000000000000000001");
        expect(field(result, "Decimal (uint128)")).toBe("42540766411282592856903984951653826561");
        expect(field(result, "Reverse DNS (PTR)")).toBe(
            "1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.8.b.d.0.1.0.0.2.ip6.arpa"
        );
        expect(field(result, "Address scope")).toContain("Documentation");
    });

    it("extracts embedded IPv4 from IPv4-mapped, NAT64, and 6to4 addresses", () => {
        expect(field(convertIpAddress("::ffff:192.0.2.128"), "Embedded IPv4 (mapped)")).toBe("192.0.2.128");
        expect(field(convertIpAddress("64:ff9b::192.0.2.33"), "Embedded IPv4 (NAT64)")).toBe("192.0.2.33");
        expect(field(convertIpAddress("2002:c0a8:0101::"), "Embedded IPv4 (6to4)")).toBe("192.168.1.1");
    });

    it("auto-detects IPv6 hex and decimal integers", () => {
        expect(convertIpAddress("0x20010db8000000000000000000000001").normalized).toBe("2001:db8::1");
        expect(convertIpAddress("20010db8000000000000000000000001").normalized).toBe("2001:db8::1");
        expect(convertIpAddress("42540766411282592856903984951653826561").normalized).toBe("2001:db8::1");
    });
});

describe("convertIpAddress — validation and errors", () => {
    it("rejects empty and invalid inputs with clear messages", () => {
        expect(() => convertIpAddress("")).toThrow("Enter an IPv4 or IPv6 address");
        expect(() => convertIpAddress("999.1.1.1")).toThrow("out of range");
        expect(() => convertIpAddress("1.2.3")).toThrow("not a valid IPv4 address");
        expect(() => convertIpAddress("192.168.01.1", "ipv4-dotted")).toThrow("leading zero");
        expect(() => convertIpAddress("192.168.010.1")).toThrow("leading zero");
        expect(() => convertIpAddress("0300.0250.0001.0001")).toThrow("leading zero");
        expect(() => convertIpAddress("4294967296", "ipv4-decimal")).toThrow("4294967295");
        expect(() => convertIpAddress("340282366920938463463374607431768211456")).toThrow("128-bit IPv6 maximum");
        expect(() => convertIpAddress("not-an-ip")).toThrow("Could not recognize");
        expect(() => convertIpAddress("zzzz", "ipv4-hex")).toThrow("not a valid 32-bit hexadecimal");
        expect(() => convertIpAddress("102", "ipv4-binary")).toThrow("not a valid 32-bit binary");
        expect(() => convertIpAddress("999", "ipv4-octal")).toThrow("not a valid octal");
    });

    it("formats a plain-text report", () => {
        const report = formatIpConversionReport("8.8.8.8");
        expect(report).toContain("Version: IPv4");
        expect(report).toContain("Dotted decimal: 8.8.8.8");
        expect(report).toContain("Decimal (uint32): 134744072");
        expect(report).toContain("Hexadecimal: 0x08080808");
    });
});
