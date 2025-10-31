"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptnew = encryptnew;
exports.decryptnew = decryptnew;
const crypto_1 = __importDefault(require("crypto"));
require("dotenv/config");
const algorithm = "aes-128-cbc";
const PADNG_TYPE = 'aes-128-cbc'; // AES-128 with CBC mode and PKCS7 padding
const ENCODE_TYPE = 'utf8';
// Convert to URL-safe Base64
function toBase64Url(buffer) {
    return buffer.toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
}
// Convert from URL-safe Base64
function fromBase64Url(str) {
    str = str.replace(/-/g, "+").replace(/_/g, "/");
    while (str.length % 4)
        str += "=";
    return Buffer.from(str, "base64");
}
// Encrypt object
function encryptnew(payload) {
    /* const key = Buffer.from(process.env.MFU_SECRET!, "utf8"); // 16 bytes
     const iv = Buffer.from(process.env.MFU_IV!, "utf8");     // 16 bytes
 
     const text = JSON.stringify(payload);
     const cipher = crypto.createCipheriv("aes-128-cbc", key, iv);
     let encrypted = cipher.update(text, "utf8", "base64");
     //encrypted += cipher.final("base64");
 
     // Convert to URL-safe Base64
     return encrypted.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");*/
    let result = '';
    try {
        const key = Buffer.from(process.env.MFU_SECRET, "utf8"); // 16 bytes
        const iv = Buffer.from(process.env.MFU_IV, "utf8"); // 16 bytes
        // Convert plainText to Buffer
        const bufferPlainText = Buffer.isBuffer(payload) ? payload : Buffer.from(JSON.stringify(payload), ENCODE_TYPE);
        // Create cipher instance
        const cipher = crypto_1.default.createCipheriv(PADNG_TYPE, key, iv);
        // Encrypt the plaintext
        let encrypted = cipher.update(bufferPlainText); // Encrypt and return as a Buffer
        encrypted = Buffer.concat([encrypted, cipher.final()]); // Finalize encryption
        // Convert encrypted Buffer to Base64 and make it URL-safe
        result = encrypted.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    catch (e) {
        throw new Error("General exception while encrypting the text.");
    }
    return result;
}
// Decrypt string
function decryptnew(encryptedText) {
    const key = Buffer.from(process.env.MFU_SECRET, "utf8"); // 16 bytes
    const iv = Buffer.from(process.env.MFU_IV, "utf8"); // 16 bytes
    if (key.length !== 16)
        throw new Error(`Invalid key length: ${key.length}, expected 16`);
    if (iv.length !== 16)
        throw new Error(`Invalid IV length: ${iv.length}, expected 16`);
    const base64 = fromBase64Url(encryptedText).toString("base64");
    const decipher = crypto_1.default.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(base64, "base64", "utf8");
    decrypted += decipher.final("utf8");
    return JSON.parse(decrypted);
}
