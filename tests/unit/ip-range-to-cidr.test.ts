import { describe, expect, it } from "vitest";
import { ipRangeToCidr } from "@/lib/tools/developer";

describe("ipRangeToCidr", () => {
    it("converts a /24 range to a single CIDR block", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.0.255");
        expect(result).toBe("10.0.0.0/24");
    });

    it("converts a /16 range to a single CIDR block", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.255.255");
        expect(result).toBe("10.0.0.0/16");
    });

    it("converts a small range to a single CIDR block", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.0.3");
        expect(result).toBe("10.0.0.0/30");
    });

    it("converts a /8 range requiring multiple blocks splits correctly", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.1.255");
        expect(result).toBe("10.0.0.0/23");
    });

    it("handles a single IP address", () => {
        const result = ipRangeToCidr("10.0.0.5-10.0.0.5");
        expect(result).toBe("10.0.0.5/32");
    });

    it("handles range 10.0.0.0-10.0.0.1 as /31", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.0.1");
        expect(result).toBe("10.0.0.0/31");
    });

    it("handles range 10.0.0.0-10.0.0.7 as /29", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.0.7");
        expect(result).toBe("10.0.0.0/29");
    });

    it("handles range 192.168.1.0-192.168.1.255 as /24", () => {
        const result = ipRangeToCidr("192.168.1.0-192.168.1.255");
        expect(result).toBe("192.168.1.0/24");
    });

    it("handles range 192.168.0.0-192.168.0.127 as /25", () => {
        const result = ipRangeToCidr("192.168.0.0-192.168.0.127");
        expect(result).toBe("192.168.0.0/25");
    });

    it("handles range 192.168.0.128-192.168.0.255 as /25", () => {
        const result = ipRangeToCidr("192.168.0.128-192.168.0.255");
        expect(result).toBe("192.168.0.128/25");
    });

    it("handles range 10.0.1.0-10.0.1.63 as /26", () => {
        const result = ipRangeToCidr("10.0.1.0-10.0.1.63");
        expect(result).toBe("10.0.1.0/26");
    });

    it("reports error for start IP greater than end IP", () => {
        const result = ipRangeToCidr("10.0.0.5-10.0.0.1");
        expect(result).toContain("Start IP must be less than or equal to end IP");
    });

    it("reports error for invalid IP format", () => {
        const result = ipRangeToCidr("999.0.0.0-10.0.0.1");
        expect(result).toContain("Invalid IP address format");
    });

    it("reports error for out of range IP", () => {
        const result = ipRangeToCidr("10.0.0.0-10.0.0.999");
        expect(result).toContain("out of range");
    });

    it("reports error for empty text", () => {
        const result = ipRangeToCidr("");
        expect(result).toContain("Error");
    });

    it("handles range 172.16.0.0-172.16.0.255 as /24", () => {
        const result = ipRangeToCidr("172.16.0.0-172.16.0.255");
        expect(result).toBe("172.16.0.0/24");
    });

    it("handles range 172.16.0.0-172.16.255.255 as /12", () => {
        const result = ipRangeToCidr("172.16.0.0-172.31.255.255");
        expect(result).toBe("172.16.0.0/12");
    });

    it("splits a non-aligned range into multiple blocks", () => {
        const result = ipRangeToCidr("10.0.0.1-10.0.0.6");
        expect(result).toBe("10.0.0.1/32\n10.0.0.2/31\n10.0.0.4/31\n10.0.0.6/32");
    });

    it("converts the whole IPv4 space to 0.0.0.0/0", () => {
        const result = ipRangeToCidr("0.0.0.0-255.255.255.255");
        expect(result).toBe("0.0.0.0/0");
    });

    it("accepts a space separated range", () => {
        const result = ipRangeToCidr("192.168.1.0 192.168.1.255");
        expect(result).toBe("192.168.1.0/24");
    });

    it("reports error for a malformed octet", () => {
        const result = ipRangeToCidr("10.0.0.x-10.0.0.1");
        expect(result).toContain("Invalid IP address format");
    });
});
