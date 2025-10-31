"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoUtils = void 0;
const crypto_1 = __importDefault(require("crypto"));
class CryptoUtils {
    static generateIV() {
        return crypto_1.default.randomBytes(16);
    }
    static hexToBytes(hex) {
        return Buffer.from(hex, "hex");
    }
    static base64ToBase64Url(base64Str) {
        return base64Str.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    static base64UrlToBase64(base64UrlStr) {
        return base64UrlStr.replace(/-/g, "+").replace(/_/g, "/");
    }
    static encryptString(aesKeyHex, data, iv) {
        const key = this.hexToBytes(aesKeyHex);
        if (![16, 24, 32].includes(key.length)) {
            throw new RangeError("Invalid AES key length. Must be 16, 24, or 32 bytes.");
        }
        const cipher = crypto_1.default.createCipheriv("aes-128-cbc", key, iv);
        let encrypted = cipher.update(data, "utf8", "base64");
        encrypted += cipher.final("base64");
        // Convert Base64 → Base64URL (same as Java)
        return this.base64ToBase64Url(encrypted);
    }
    // 🔹 Decrypt (for testing)
    static decryptString(aesKeyHex, encryptedBase64Url, iv) {
        const key = this.hexToBytes(aesKeyHex);
        const base64 = this.base64UrlToBase64(encryptedBase64Url);
        const decipher = crypto_1.default.createDecipheriv("aes-128-cbc", key, iv);
        let decrypted = decipher.update(base64, "base64", "utf8");
        decrypted += decipher.final("utf8");
        return decrypted;
    }
}
exports.CryptoUtils = CryptoUtils;
