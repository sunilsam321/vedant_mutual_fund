"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const crypto = __importStar(require("crypto"));
function encryptAesCbcPkcs7(data, key, iv) {
    const keyBytes = Buffer.from(key, 'utf8');
    const ivBytes = Buffer.from(iv, 'utf8');
    const cipher = crypto.createCipheriv('aes-128-cbc', keyBytes, ivBytes);
    let encrypted = cipher.update(data, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    return encrypted;
}
// Inputs
const entityId = '400C01';
const clientUser = 'VDNTATAPI';
const clientPwd = 'V3dn#@p1';
const aesKey = 'N2HQM7GLBHGIQUEE'; // 16-char AES key
const ivKey = 'HALDE5MLYZ5FQ20U'; // 16-char IV
// Encrypt both fields
const encryptedClientUser = encryptAesCbcPkcs7(clientUser, aesKey, ivKey);
const encryptedClientPwd = encryptAesCbcPkcs7(clientPwd, aesKey, ivKey);
// Create final payload
const payload = {
    entityId: entityId,
    clientUser: encryptedClientUser,
    clientPwd: encryptedClientPwd
};
// Output result
console.log('🔐 Encrypted Payload:');
console.log(JSON.stringify(payload, null, 2));
