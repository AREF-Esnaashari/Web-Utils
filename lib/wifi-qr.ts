import { generateQrMatrix, qrMatrixToSvg } from "@/lib/qr-code";

export const WIFI_ENCRYPTION_TYPES = ["WPA", "WEP", "nopass"] as const;

export type WifiEncryptionType = (typeof WIFI_ENCRYPTION_TYPES)[number];

export const WIFI_ENCRYPTION_LABELS: Record<WifiEncryptionType, string> = {
    WPA: "WPA / WPA2 / WPA3",
    WEP: "WEP (Legacy)",
    nopass: "None (Open Network)",
};

export const MAX_SSID_UTF8_BYTES = 32;
export const MIN_WPA_PASSWORD_LENGTH = 8;
export const MAX_WPA_PASSWORD_LENGTH = 63;

export const DEFAULT_WIFI_FOREGROUND = "#000000";
export const DEFAULT_WIFI_BACKGROUND = "#ffffff";

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;
const CONTROL_CHAR_PATTERN = /[\r\n\0]/;

export interface WifiQrOptions {
    ssid: string;
    password?: string;
    encryption?: WifiEncryptionType;
    hidden?: boolean;
    foregroundColor?: string;
    backgroundColor?: string;
}

export interface ResolvedWifiQrOptions {
    ssid: string;
    password: string;
    encryption: WifiEncryptionType;
    hidden: boolean;
    foregroundColor: string;
    backgroundColor: string;
}

export interface GeneratedWifiQr {
    options: ResolvedWifiQrOptions;
    payload: string;
    payloadBytes: number;
    ssidBytes: number;
    matrix: boolean[][];
    moduleCount: number;
    svg: string;
}

/**
 * Escapes `\`, `;`, `,`, `:`, and `"` per the ZXing / Android / iOS `WIFI:` QR URI spec.
 */
export function escapeWifiValue(value: string): string {
    return value.replace(/([\\;,:"])/g, "\\$1");
}

export function validateWifiQrOptions(options: WifiQrOptions): ResolvedWifiQrOptions {
    const encryption = options.encryption ?? "WPA";
    if (!WIFI_ENCRYPTION_TYPES.includes(encryption)) {
        throw new Error(
            `Unsupported encryption "${String(encryption)}". Expected one of: ${WIFI_ENCRYPTION_TYPES.join(", ")}.`,
        );
    }

    const rawSsid = options.ssid ?? "";
    if (!rawSsid.trim()) {
        throw new Error("Enter a Wi-Fi network name (SSID).");
    }
    if (CONTROL_CHAR_PATTERN.test(rawSsid)) {
        throw new Error("Network name (SSID) cannot contain line breaks or null characters.");
    }
    const ssidBytes = new TextEncoder().encode(rawSsid).length;
    if (ssidBytes > MAX_SSID_UTF8_BYTES) {
        throw new Error(
            `Wi-Fi network name (SSID) exceeds the ${MAX_SSID_UTF8_BYTES}-byte IEEE 802.11 limit (${ssidBytes} bytes).`,
        );
    }

    const password = options.password ?? "";
    if (CONTROL_CHAR_PATTERN.test(password)) {
        throw new Error("Wi-Fi password cannot contain line breaks or null characters.");
    }

    if (encryption === "WPA") {
        if (password.length === 0) {
            throw new Error("Enter a password for WPA / WPA2 / WPA3 networks (or switch encryption to None).");
        }
        const isHexPsk = /^[0-9a-fA-F]{64}$/.test(password);
        if (!isHexPsk && (password.length < MIN_WPA_PASSWORD_LENGTH || password.length > MAX_WPA_PASSWORD_LENGTH)) {
            throw new Error(
                `WPA/WPA2/WPA3 passphrases must be ${MIN_WPA_PASSWORD_LENGTH}–${MAX_WPA_PASSWORD_LENGTH} characters (or 64 hex PSK digits).`,
            );
        }
    } else if (encryption === "WEP") {
        if (password.length === 0) {
            throw new Error("Enter a WEP key (or switch encryption to None).");
        }
        const isValidWep =
            password.length === 5 ||
            password.length === 13 ||
            /^[0-9a-fA-F]{10}$/.test(password) ||
            /^[0-9a-fA-F]{26}$/.test(password);
        if (!isValidWep) {
            throw new Error("WEP keys must be 5 or 13 ASCII characters, or 10 or 26 hex digits.");
        }
    } else if (password.length > 0) {
        throw new Error("Remove the password when encryption is set to None (open network).");
    }

    const foregroundColor = (options.foregroundColor ?? DEFAULT_WIFI_FOREGROUND).trim();
    if (!HEX_COLOR_PATTERN.test(foregroundColor)) {
        throw new Error("Foreground color must be a 6-digit hex value such as #000000.");
    }

    const backgroundColor = (options.backgroundColor ?? DEFAULT_WIFI_BACKGROUND).trim();
    if (!HEX_COLOR_PATTERN.test(backgroundColor)) {
        throw new Error("Background color must be a 6-digit hex value such as #ffffff.");
    }

    if (foregroundColor.toLowerCase() === backgroundColor.toLowerCase()) {
        throw new Error("Foreground and background colors must differ so QR scanners can read the code.");
    }

    return {
        ssid: rawSsid,
        password,
        encryption,
        hidden: options.hidden ?? false,
        foregroundColor,
        backgroundColor,
    };
}

export function buildWifiQrPayload(options: ResolvedWifiQrOptions): string {
    const parts = [
        `T:${options.encryption}`,
        `S:${escapeWifiValue(options.ssid)}`,
    ];
    if (options.encryption !== "nopass") {
        parts.push(`P:${escapeWifiValue(options.password)}`);
    }
    if (options.hidden) {
        parts.push("H:true");
    }
    return `WIFI:${parts.join(";")};;`;
}

export function generateWifiQrCode(options: WifiQrOptions): GeneratedWifiQr {
    const resolved = validateWifiQrOptions(options);
    const payload = buildWifiQrPayload(resolved);
    const payloadBytes = new TextEncoder().encode(payload).length;
    const ssidBytes = new TextEncoder().encode(resolved.ssid).length;
    const matrix = generateQrMatrix(payload);
    const svg = qrMatrixToSvg(matrix, resolved.foregroundColor, resolved.backgroundColor);

    return {
        options: resolved,
        payload,
        payloadBytes,
        ssidBytes,
        matrix,
        moduleCount: matrix.length,
        svg,
    };
}

export function parseWifiQrOptionsFromFields(
    fields: Record<string, string> = {},
    fallbackText = "",
): WifiQrOptions {
    const ssid =
        fields.ssid !== undefined && fields.ssid !== ""
            ? fields.ssid
            : fallbackText !== ""
            ? fallbackText
            : fields.a ?? "";

    const rawEncryption = fields.encryption?.trim() || fields.auth?.trim() || "";
    const encryption = (rawEncryption || "WPA") as WifiEncryptionType;

    const password =
        fields.password !== undefined
            ? fields.password
            : fields.b !== undefined && encryption !== "nopass"
            ? fields.b
            : "";

    return {
        ssid,
        password,
        encryption,
        hidden: fields.hidden === "true" || fields.hidden === "1",
        foregroundColor: fields.foregroundColor || undefined,
        backgroundColor: fields.backgroundColor || undefined,
    };
}
