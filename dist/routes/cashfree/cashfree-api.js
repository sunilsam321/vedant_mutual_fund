"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cashfree_handler_1 = require("./cashfree-handler");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
let { tokenMiddleWare } = proses_jwt_1.default;
const router = express_1.default.Router();
//adhaar verification without mobile parameter-
router.post("/initiate-aadhaar-verification", tokenMiddleWare, async (req, res) => {
    try {
        const { aadhaar } = req.body;
        if (!aadhaar) {
            throw (0, proses_response_1.other)(res, 'Aadhaar are required');
        }
        const response = await (0, cashfree_handler_1.aadhaarVerificationWihtoutMobile)(aadhaar);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "Aadhaar OTP request initiated successfully.");
    }
    catch (error) {
        if (error instanceof Error) {
            (0, proses_response_1.other)(res, error.message);
        }
        else {
            error_logger_1.default.write({ type: "initiate-aadhaar-verification", error });
            (0, proses_response_1.serverError)(res, error);
        }
    }
});
//otb verirification without mobile-
router.post("/aadhaar-otp-verification", tokenMiddleWare, async (req, res) => {
    try {
        const { aadhaar, otp, ref_id } = req.body;
        // Validate required fields
        if (!aadhaar || !otp || !ref_id) {
            throw (0, proses_response_1.other)(res, 'Aadhaar, OTP and ref_id are all required');
        }
        // Call service function
        const adhaarResp = await (0, cashfree_handler_1.aadhaarOtpVerificationWithOutMobile)(aadhaar, otp, ref_id);
        // Send success response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, adhaarResp, "Aadhaar Verified successfully");
    }
    catch (error) {
        if (error instanceof Error) {
            (0, proses_response_1.other)(res, error.message);
        }
        else {
            error_logger_1.default.write({ type: "aadhaar-otp-verification", error });
            (0, proses_response_1.serverError)(res, error);
        }
    }
});
//PAN verification lite without mobile-
router.post("/initiate-pan-verification", tokenMiddleWare, async (req, res) => {
    try {
        const { pan, name, dob } = req.body;
        // Validate required fields
        if (!pan || !name || !dob) {
            return res.status(400).json({
                status: "F",
                remark: "PAN, and Name,DOB are required",
            });
        }
        // Call service function
        const panResponse = await (0, cashfree_handler_1.panVerificationLiteWithOutMobile)(pan, name, dob);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, panResponse, "PAN Verified successfully");
    }
    catch (error) {
        if (error instanceof Error) {
            (0, proses_response_1.other)(res, error.message);
        }
        else {
            error_logger_1.default.write({ type: "aadhaar-otp-verification", error });
            (0, proses_response_1.serverError)(res, error);
        }
    }
});
//Bank verification process without mobile-
router.post("/initiate-bank-account-verification", tokenMiddleWare, async (req, res) => {
    try {
        const { mobile, bankAcNo, bankAcIfsc, bankAcNameInBank } = req.body;
        // Validate required fields
        if (!mobile || !bankAcNo || !bankAcIfsc || !bankAcNameInBank) {
            throw (0, proses_response_1.other)(res, 'Mobile, Bank Account Number, IFSC, and Name in Bank are required');
        }
        // Call service function
        const bankResponse = await (0, cashfree_handler_1.bankAccountNoVerificationWithoutMobile)(mobile, bankAcNo, bankAcIfsc, bankAcNameInBank);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, bankResponse, "Bank Account Number verified successfully");
    }
    catch (error) {
        if (error instanceof Error) {
            (0, proses_response_1.other)(res, error.message);
        }
        else {
            error_logger_1.default.write({ type: "initiate-bank-account-verification", error });
            (0, proses_response_1.serverError)(res, error);
        }
    }
});
module.exports = router;
