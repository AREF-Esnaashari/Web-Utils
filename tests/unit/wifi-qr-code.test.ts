import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    MAX_SSID_UTF8_BYTES,
    buildWifiQrPayload,
    escapeWifiValue,
    generateWifiQrCode,
    parseWifiQrOptionsFromFields,
    validateWifiQrOptions,
} from "@/lib/wifi-qr";

describe("wifi qr code generator", () => {
    it("escapes special ZXing Wi-Fi delimiters accurately", () => {
        expect(escapeWifiValue('Net\\Work;Name,Foo:"Bar"')).toBe('Net\\\\Work\\;Name\\,Foo\\:\\"Bar\\"');

        const wpa = validateWifiQrOptions({
            ssid: "Studio;Net",
            password: "pass:word,123",
            encryption: "WPA",
            hidden: false,
        });
        expect(buildWifiQrPayload(wpa)).toBe("WIFI:T:WPA;S:Studio\\;Net;P:pass\\:word\\,123;;");

        const openHidden = validateWifiQrOptions({
            ssid: "Lobby-Free",
            encryption: "nopass",
            hidden: true,
        });
        expect(buildWifiQrPayload(openHidden)).toBe("WIFI:T:nopass;S:Lobby-Free;H:true;;");
    });

    it("generates scannable SVG QR codes for WPA, WEP, and open networks", () => {
        const wpa = generateWifiQrCode({
            ssid: "CafeGuest",
            password: "espresso-2026",
            encryption: "WPA",
        });
        expect(wpa.payload).toBe("WIFI:T:WPA;S:CafeGuest;P:espresso-2026;;");
        expect(wpa.moduleCount).toBeGreaterThanOrEqual(21);
        expect(wpa.svg).toContain("<svg");
        expect(wpa.svg).toContain('fill="#000000"');

        const wepAscii = generateWifiQrCode({
            ssid: "LegacyLab",
            password: "12345",
            encryption: "WEP",
            foregroundColor: "#1e293b",
            backgroundColor: "#f8fafc",
        });
        expect(wepAscii.payload).toBe("WIFI:T:WEP;S:LegacyLab;P:12345;;");
        expect(wepAscii.svg).toContain('fill="#1e293b"');
        expect(wepAscii.svg).toContain('fill="#f8fafc"');

        const wepHex26 = generateWifiQrCode({
            ssid: "LegacyHex",
            password: "A1B2C3D4E5F60718293A4B5C6D",
            encryption: "WEP",
        });
        expect(wepHex26.options.encryption).toBe("WEP");

        const open = generateWifiQrCode({
            ssid: "OpenCampus",
            encryption: "nopass",
        });
        expect(open.payload).toBe("WIFI:T:nopass;S:OpenCampus;;");
    });

    it("validates SSID UTF-8 length boundaries, WPA 64-hex PSK, and QR byte capacity", () => {
        const exact32Ascii = generateWifiQrCode({
            ssid: "A".repeat(MAX_SSID_UTF8_BYTES),
            password: "password123",
            encryption: "WPA",
        });
        expect(exact32Ascii.ssidBytes).toBe(32);

        expect(() =>
            generateWifiQrCode({
                ssid: "🛜".repeat(9), // 9 * 4 = 36 UTF-8 bytes
                password: "password123",
            }),
        ).toThrow(/32-byte IEEE 802.11 limit/);

        const hexPsk = generateWifiQrCode({
            ssid: "HexNet",
            password: "a".repeat(64),
            encryption: "WPA",
        });
        expect(hexPsk.options.password).toHaveLength(64);

        expect(() =>
            generateWifiQrCode({
                ssid: "TooLongPayloadNet",
                password: "z".repeat(63) + "extra", // > 63 non-hex
            }),
        ).toThrow(/8–63 characters/);

        // Valid 32-byte SSID + 63-char escaped password exceeds 106-byte QR limit cleanly.
        expect(() =>
            generateWifiQrCode({
                ssid: "S".repeat(32),
                password: "P;".repeat(31) + "X", // 63 chars -> 94 bytes after escaping
            }),
        ).toThrow(/106 UTF-8 bytes/);
    });

    it("rejects empty SSID, invalid WPA/WEP credentials, control chars, and unreadable colors", () => {
        expect(() => generateWifiQrCode({ ssid: "   ", password: "password123" })).toThrow(/Enter a Wi-Fi network name/);
        expect(() => generateWifiQrCode({ ssid: "Bad\nNet", password: "password123" })).toThrow(/line breaks/);
        expect(() => generateWifiQrCode({ ssid: "MyNet", password: "" })).toThrow(/Enter a password/);
        expect(() => generateWifiQrCode({ ssid: "MyNet", password: "short" })).toThrow(/8–63 characters/);
        expect(() => generateWifiQrCode({ ssid: "MyNet", password: "bad\npassword" })).toThrow(/line breaks/);
        expect(() => generateWifiQrCode({ ssid: "MyNet", encryption: "WEP", password: "" })).toThrow(/Enter a WEP key/);
        expect(() => generateWifiQrCode({ ssid: "MyNet", encryption: "WEP", password: "123" })).toThrow(/5 or 13 ASCII/);
        expect(() =>
            generateWifiQrCode({ ssid: "MyNet", encryption: "nopass", password: "secret" }),
        ).toThrow(/Remove the password/);
        expect(() =>
            generateWifiQrCode({ ssid: "MyNet", encryption: "WPA3" as never, password: "password123" }),
        ).toThrow(/Unsupported encryption/);
        expect(() =>
            generateWifiQrCode({ ssid: "MyNet", password: "password123", foregroundColor: "black" }),
        ).toThrow(/6-digit hex/);
        expect(() =>
            generateWifiQrCode({
                ssid: "MyNet",
                password: "password123",
                foregroundColor: "#112233",
                backgroundColor: "#112233",
            }),
        ).toThrow(/must differ/);
    });

    it("parses catalog fields, runs through runCatalogTool, and registers wifi-qr-code", async () => {
        const res = await runCatalogTool("wifi-qr-code", {
            files: [],
            text: "",
            fields: {
                ssid: "GuestNet",
                password: "welcome-wifi",
                encryption: "WPA",
                hidden: "true",
            },
        });
        expect(res.text).toContain("WIFI:T:WPA;S:GuestNet;P:welcome-wifi;H:true;;");
        expect(res.text).toContain("<svg");
        expect(res.files?.[0]?.name).toBe("wifi-qr-code.svg");
        expect(res.files?.[0]?.mime).toBe("image/svg+xml");

        const openOpts = parseWifiQrOptionsFromFields({ a: "Lobby", encryption: "nopass", b: "ignored" });
        expect(openOpts.ssid).toBe("Lobby");
        expect(openOpts.password).toBe("");

        await expect(
            runCatalogTool("wifi-qr-code", {
                files: [],
                text: "",
                fields: { ssid: "GuestNet", password: "123", encryption: "WPA" },
            }),
        ).rejects.toThrow(/8–63 characters/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("wifi-qr-code")).toBe(true);
        expect(isThinCatalogPath("/wifi-qr-code")).toBe(false);
    });
});
