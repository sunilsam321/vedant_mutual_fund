"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendAadhaarOtp = sendAadhaarOtp;
exports.verifyAadhaarOtp = verifyAadhaarOtp;
exports.verifyPan = verifyPan;
exports.verifyPanLite = verifyPanLite;
exports.verifyBank = verifyBank;
const axios_1 = __importDefault(require("axios"));
async function sendAadhaarOtp(aadhaar_number) {
    const url = process.env.CASHFREE_SEND_AADHAAR_OTP_URL;
    const clientId = process.env.CASHFREE_CLIENT_ID;
    const clientSecret = process.env.CASHFREE_CLIENT_SECRET;
    if (!url) {
        throw new Error('Cashfree Aadhaar OTP URL is not configured');
    }
    if (!clientId || !clientSecret) {
        throw new Error('Cashfree credentials are not configured');
    }
    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': clientId,
        'x-client-secret': clientSecret,
    };
    try {
        const requestPayload = { aadhaar_number };
        const response = await axios_1.default.post(url, requestPayload, { headers });
        return response.data;
    }
    catch (error) {
        const res = error.response?.data;
        throw new Error(res?.message || 'Aadhaar OTP request failed');
    }
}
async function verifyAadhaarOtp(otp, refId) {
    const url = process.env.CASHFREE_VERIFY_AADHAAR_OTP_URL || '';
    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': process.env.CASHFREE_CLIENT_ID,
        'x-client-secret': process.env.CASHFREE_CLIENT_SECRET,
    };
    try {
        const requestPayload = { otp: otp, ref_id: refId };
        const response = await axios_1.default.post(url, requestPayload, { headers });
        return response.data;
    }
    catch (error) {
        const res = error.response?.data;
        throw new Error(res?.message || 'Aadhaar OTP request failed');
    }
}
async function verifyPan(pan, name) {
    const url = process.env.CASHFREE_VERIFY_PAN_URL || '';
    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': process.env.CASHFREE_CLIENT_ID,
        'x-client-secret': process.env.CASHFREE_CLIENT_SECRET,
    };
    try {
        const requestPayload = { pan, name };
        const response = await axios_1.default.post(url, requestPayload, { headers });
        return response.data;
    }
    catch (error) {
        const res = error.response?.data;
        throw new Error(res?.message || 'Aadhaar OTP request failed');
    }
}
//verify pan lite -
async function verifyPanLite(verification_id, pan, name, dob) {
    const url = process.env.CASHFREE_VERIFY_PAN_LITE_URL || '';
    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': process.env.CASHFREE_CLIENT_ID,
        'x-client-secret': process.env.CASHFREE_CLIENT_SECRET,
    };
    try {
        const requestPayload = { verification_id, pan, name, dob };
        const response = await axios_1.default.post(url, requestPayload, { headers });
        return response.data;
    }
    catch (error) {
        const res = error.response?.data;
        throw new Error(res?.message || 'PAN Verification failed');
    }
}
async function verifyBank(bank_account, ifsc, name, phone) {
    const url = process.env.CASHFREE_VERIFY_BANK_ACCOUNT_URL || '';
    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': process.env.CASHFREE_CLIENT_ID,
        'x-client-secret': process.env.CASHFREE_CLIENT_SECRET,
    };
    try {
        const requestPayload = { bank_account, ifsc, name, phone };
        const response = await axios_1.default.post(url, requestPayload, { headers });
        return response.data;
    }
    catch (error) {
        const res = error.response?.data;
        throw new Error(res?.message || 'Bank Verification failed');
    }
}
