import { runCatalogTool } from "@/lib/catalog-ops";

export function argon2Hash(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("argon2-hash", { files: [], fields, text });
}

export function backupCodesGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("backup-codes-generator", { files: [], fields, text });
}

export function bcryptGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("bcrypt-generator", { files: [], fields, text });
}

export function browserFingerprintViewer(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("browser-fingerprint-viewer", { files: [], fields, text });
}

export function csrGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("csr-generator", { files: [], fields, text });
}

export function cryptoRecipeWorkbench(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("crypto-recipe-workbench", { files: [], fields, text });
}

export function cspGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("csp-generator", { files: [], fields, text });
}

export function emailHeaderAnalyzer(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("email-header-analyzer", { files: [], fields, text });
}

export function encryptFile(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("encrypt-file", { files, fields, text });
}

export function encryptText(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("encrypt-text", { files: [], fields, text });
}

export function encryptedShareLink(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("encrypted-share-link", { files: [], fields, text });
}

export function hashIdentifier(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("hash-identifier", { files: [], fields, text });
}

export function homoglyphDetector(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("homoglyph-detector", { files: [], fields, text });
}

export function imageSteganography(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-steganography", { files, fields, text });
}

export function jwkPemConverter(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("jwk-pem-converter", { files: [], fields, text });
}

export function jwtGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("jwt-generator", { files: [], fields, text });
}

export function keyPairGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("key-pair-generator", { files: [], fields, text });
}

export function luhnCardValidator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("luhn-card-validator", { files: [], fields, text });
}

export function officeMetadataRemover(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("office-metadata-remover", { files, fields, text });
}

export function passphraseGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("passphrase-generator", { files: [], fields, text });
}

export function passwordGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("password-generator", { files: [], fields, text });
}

export function passwordStrengthChecker(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("password-strength-checker", { files: [], fields, text });
}

export function pemDerConverter(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("pem-der-converter", { files: [], fields, text });
}

export function exifRemover(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("exif-remover", { files, fields, text });
}

export function exifViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("exif-viewer", { files, fields, text });
}

export function pinGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("pin-generator", { files: [], fields, text });
}

export function randomBytesGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("random-bytes-generator", { files: [], fields, text });
}

export function randomStringGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("random-string-generator", { files: [], fields, text });
}

export function securityHeadersAnalyzer(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("security-headers-analyzer", { files: [], fields, text });
}

export function sshKeyFingerprint(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("ssh-key-fingerprint", { files: [], fields, text });
}

export function suspiciousUrlAnalyzer(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("suspicious-url-analyzer", { files: [], fields, text });
}

export function textRedactor(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("text-redactor", { files: [], fields, text });
}

export function totpGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("totp-generator", { files: [], fields, text });
}

export function certificateDecoder(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("certificate-decoder", { files: [], fields, text });
}

export function decryptFile(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("decrypt-file", { files, fields, text });
}

export function decryptText(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("decrypt-text", { files: [], fields, text });
}

export function fileChecksum(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("file-checksum", { files, fields, text });
}

export function jwtExpiryInspector(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("jwt-expiry-inspector", { files: [], fields, text });
}

export function randomHexGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("random-hex-generator", { files: [], fields, text });
}

export function rsaKeyGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("rsa-key-generator", { files: [], fields, text });
}

export function secretKeyGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("secret-key-generator", { files: [], fields, text });
}

export function sshKeyGenerator(text: string, fields: Record<string, string> = {}) {
    return runCatalogTool("ssh-key-generator", { files: [], fields, text });
}

