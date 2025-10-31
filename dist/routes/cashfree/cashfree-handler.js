"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bankAccountNoVerificationWithoutMobile = exports.panVerificationLiteWithOutMobile = exports.aadhaarOtpVerificationWithOutMobile = exports.aadhaarVerificationWihtoutMobile = exports.getUserByEmail = exports.checkPassword = exports.tenantUserByEmail$ = void 0;
const { MakeQuery } = require("../../services/model-service");
const init_control_db_1 = require("../../db/core/init-control-db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const cashfree_service_1 = require("../../services/cashfree.service");
const tenantUserByEmail$ = (email, instance) => {
    return init_control_db_1.Users.findOne({
        where: { email },
        attributes: [
            "name",
            "email",
            "mobile",
            "designation",
            "roleId",
            "password",
        ],
    });
};
exports.tenantUserByEmail$ = tenantUserByEmail$;
//function to check password in db
const checkPassword = (pass, hash) => {
    return bcryptjs_1.default.compareSync(pass, hash);
};
exports.checkPassword = checkPassword;
//function to check email in db
const getUserByEmail = (email) => {
    return init_control_db_1.Users.findOne({ where: { email } });
};
exports.getUserByEmail = getUserByEmail;
const aadhaarVerificationWihtoutMobile = async (aadhaar) => {
    const aadhaarResponse = await (0, cashfree_service_1.sendAadhaarOtp)(aadhaar);
    return aadhaarResponse;
};
exports.aadhaarVerificationWihtoutMobile = aadhaarVerificationWihtoutMobile;
const aadhaarOtpVerificationWithOutMobile = async (aadhaar, otp, ref_id) => {
    // Verify Aadhaar OTP with external service
    const aadhaarResponse = await (0, cashfree_service_1.verifyAadhaarOtp)(otp, ref_id);
    // Return consistent result
    return aadhaarResponse;
};
exports.aadhaarOtpVerificationWithOutMobile = aadhaarOtpVerificationWithOutMobile;
const panVerificationLiteWithOutMobile = async (pan, name, dob) => {
    const mobile = "7555";
    const uniqueId = generateUniqueId(mobile, pan);
    // Example output: "9812341698765432100"
    // Call PAN verification service
    const panResponse = await (0, cashfree_service_1.verifyPanLite)(uniqueId, pan, name, dob);
    // Return consistent result
    return panResponse;
};
exports.panVerificationLiteWithOutMobile = panVerificationLiteWithOutMobile;
// Helper function to generate unique ID
const generateUniqueId = (mobile, pan) => {
    // Get first 2 digits of mobile
    const mobileDigits = String(mobile).substring(0, 2);
    // Get last 4 digits of PAN (remove spaces and make uppercase)
    const cleanedPan = String(pan).replace(/\s+/g, '').toUpperCase();
    const panDigits = cleanedPan.substring(cleanedPan.length - 4);
    // Generate a unique number (timestamp + random 4 digits)
    const uniqueNumber = Date.now() + Math.floor(Math.random() * 10000);
    return `${mobileDigits}${panDigits}${uniqueNumber}`;
};
const bankAccountNoVerificationWithoutMobile = async (mobile, bankAcNo, bankAcIfsc, bankAcNameInBank) => {
    const bankVerificationResponse = await (0, cashfree_service_1.verifyBank)(bankAcNo, bankAcIfsc, bankAcNameInBank, mobile);
    // Return consistent result
    return bankVerificationResponse;
};
exports.bankAccountNoVerificationWithoutMobile = bankAccountNoVerificationWithoutMobile;
