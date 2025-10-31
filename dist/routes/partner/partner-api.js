"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const partner_handler_1 = require("./partner-handler");
//import { sendEmail } from "../../service/email.service2";
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const email_service2_1 = require("../../services/email.service2");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const response_1 = require("proses-response/dist/response");
const mfu_scheme_service_1 = require("../../services/mfu.scheme.service");
const path_1 = __importDefault(require("path"));
let { tokenMiddleWare, generateToken } = proses_jwt_1.default;
const router = express_1.default.Router();
router.post("/registration-status", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile } = body;
        if (!mobile) {
            // Return with sendEncryptedResponse for consistent format
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number is required",
            }, "registration-status");
        }
        const [regStatus, created] = await (0, partner_handler_1.getOrCreateRegistrationStatus)(mobile);
        // Use the consistent encryption response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: created ? "Created" : "Found",
            regStatus,
        }, "registration-status");
    }
    catch (error) {
        error_logger_1.default.write({ type: "registration-status error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//mobile-verification -
router.post("/mobile-verification", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile, userType } = body;
        if (!mobile) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number is required",
            }, "mobile-verification");
        }
        const serviceResponse = await (0, partner_handler_1.mobileVerification)(mobile, userType);
        if (!serviceResponse.success) {
            // If service says failure (mobile exists or any other error)
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: serviceResponse.message,
            }, "mobile-verification");
        }
        // If success
        return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: serviceResponse.message,
            data: serviceResponse.data,
        }, "mobile-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "mobile-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
// ujjwal
router.get("/rm/dashboard", async (req, res) => {
    try {
        console.log("inside the api");
        const results = await (0, partner_handler_1.rmDashboardDetail)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : results ? 1 : 0,
        }, "rmDashboardDetail search");
        console.log("inside the api- " + results);
    }
    catch (error) {
        error_logger_1.default.write({ type: "rmDashboardDetail search error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//OTP verification--
router.post("/mobile-otp-verification", async (req, res) => {
    try {
        const { mobile, userType, otp } = req.body;
        // Input validation
        if (!mobile || !otp) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile ,otp number is required",
            }, "mobile-otp-verification");
        }
        console.log("inside the ");
        // Call the service
        const resp = await (0, partner_handler_1.mobileOtpVerification)(mobile, userType, otp);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Mobile OTP initiated successfully",
            resp,
        }, "mobile-otp-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "mobile-otp-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//Adhaar Verification send otp
router.post("/aadhaar-verification", async (req, res) => {
    try {
        const { mobile, aadhaar } = req.body;
        if (!mobile || !aadhaar) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile ,aadhaar number is required",
            }, "aadhaar-verification");
        }
        const userReg = await (0, partner_handler_1.aadhaarVerification)(mobile, aadhaar);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Aadhaar OTP sent successfully",
            userReg,
        }, "aadhaar-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "aadhaar-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//otb verirification without mobile-
router.post("/aadhaar-otp-verification", async (req, res) => {
    try {
        const { mobile, aadhaar, otp, ref_id } = req.body;
        // Validate required fields
        if (!mobile || !aadhaar || !otp || !ref_id) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile ,aadhaar number is required",
            }, "aadhaar-otp-verification");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.aadhaarOtpVerification)(mobile, aadhaar, otp, ref_id);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Aadhaar Verified successfully",
            userReg,
        }, "aadhaar-otp-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "aadhaar-otp-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
// Assuming you have imported your service
// import { aadhaarOtpVerification } from "../services/partner-handler";
router.post("/aadhaar-otp-verification", async (req, res) => {
    try {
        const { mobile, aadhaar, otp, ref_id } = req.body;
        // Validate required fields
        if (!mobile || !aadhaar || !otp || !ref_id) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile, Aadhaar, OTP and ref_id are all required",
            }, "aadhaar-otp-verification");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.aadhaarOtpVerification)(mobile, aadhaar, otp, ref_id);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Aadhaar Verified successfully",
            userReg,
        }, "aadhaar-otp-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "aadhaar-otp-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//PAN verification lite-
router.post("/pan-verification", async (req, res) => {
    try {
        const { mobile, pan, name, dob } = req.body;
        // Validate required fields
        if (!mobile || !pan || !name || !dob) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile, PAN, and Name,DOB are required",
            }, "pan-verification");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.panVerificationLite)(mobile, pan, name, dob);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "PAN Verified successfully",
            userReg,
        }, "pan-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "pan-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//Bank verification process-
router.post("/bank-account-verification", async (req, res) => {
    try {
        const { mobile, bankAcNo, bankAcIfsc, bankAcNameInBank } = req.body;
        // Validate required fields
        if (!mobile || !bankAcNo || !bankAcIfsc || !bankAcNameInBank) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile, Bank Account Number, IFSC, and Name in Bank are required",
            }, "bank-account-verification");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.bankAccountNoVerification)(mobile, bankAcNo, bankAcIfsc, bankAcNameInBank);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Bank Account Number verified successfully",
            userReg,
        }, "bank-account-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "bank-account-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//nismUpload
router.post("/nism-upload", async (req, res) => {
    try {
        const { mobile, nismDoc, arn_no, euin_no } = req.body;
        // Validate required fields
        if (!mobile || !nismDoc) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number and NISM Document are required",
            }, "nism-upload");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.nismUpload)(mobile, nismDoc, arn_no, euin_no);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "NISM Document updated successfully",
            userReg,
        }, "nism-upload");
    }
    catch (error) {
        error_logger_1.default.write({ type: "nism-upload error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/email-verification", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile, email } = body;
        if (!mobile || !email) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number and Email are required",
            }, "email-verification");
        }
        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body { background-color: #f4f4f4; font-family: Arial, sans-serif; }
          .container { max-width: 500px; margin: 40px auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); padding: 30px; text-align: center; }
          .logo img { width: 120px; margin-bottom: 20px; }
          .title { font-size: 22px; color: #333; margin-bottom: 20px; }
          .otp-box { font-size: 36px; color: #28a745; font-weight: bold; letter-spacing: 4px; background: #f0fff0; padding: 15px 0; border-radius: 6px; margin: 20px 0; }
          .message { font-size: 15px; color: #555; margin: 10px 0 20px; }
          .footer { font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 15px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">
            <img src="https://vedantasset.com/wp-content/uploads/2024/03/cropped-vedant-asset-logo.webp" alt="Vedant Asset Logo" />
          </div>
          <div class="title">Your Email OTP</div>
          <div class="message">Dear User,</div>
          <div class="message">Use the following OTP to verify your email address:</div>
          <div class="otp-box">${otp}</div>
          <div class="message">This OTP is valid for 10 minutes. Please do not share it with anyone.</div>
          <div class="footer">
            © ${new Date().getFullYear()} Vedant Asset Limited. All rights reserved.
          </div>
        </div>
      </body>
    </html>`;
        // Send email
        await (0, email_service2_1.sendEmail)(email, "Customer", "Your Email Verification OTP", htmlContent);
        // Save log
        await (0, partner_handler_1.saveEmailLog)(mobile, email, otp);
        // Send encrypted response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Email OTP sent successfully",
        }, "email-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "email-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/email-otp-verification", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile, email, otp } = body;
        // Validate required fields
        if (!mobile || !email || !otp) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number, Email, and OTP are required",
            }, "email-otp-verification");
        }
        // Call service function
        const verificationResult = await (0, partner_handler_1.emailOtpVerification)(mobile, email, otp);
        // Send encrypted response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Email verified successfully",
            verificationResult,
        }, "email-otp-verification");
    }
    catch (error) {
        error_logger_1.default.write({ type: "email-otp-verification error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/update-nominee", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile, nomineeName, nomineeRelation, nomineeType, nomineeDob, nomineePan, } = body;
        // Validate required fields
        if (!mobile ||
            !nomineeName ||
            !nomineeRelation ||
            !nomineeType ||
            !nomineeDob ||
            !nomineePan) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "All nominee details (Mobile, Name, Relation, Type, DOB, PAN) are required",
            }, "update-nominee");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.updateNominee)(mobile, nomineeName, nomineeRelation, nomineeType, nomineeDob, nomineePan);
        // Send encrypted response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Nominee updated successfully",
            userReg,
        }, "update-nominee");
    }
    catch (error) {
        error_logger_1.default.write({ type: "update-nominee error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/complete-registration", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile, password } = body;
        // Validate required fields
        if (!mobile || !password) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number and password are required",
            }, "complete-registration");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.completeRegistration)(mobile, password);
        // Send encrypted response
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "User registration completed successfully",
            userReg,
        }, "complete-registration");
    }
    catch (error) {
        error_logger_1.default.write({ type: "complete-registration error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//save and continue button process
router.post("/save_continue_adhaar_details", async (req, res) => {
    try {
        const { name, adhaar, mobile, address, dob } = req.body;
        // Validate required fields
        if (!name || !adhaar || !mobile || !address || !dob) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile ,aadhaar number is required",
            }, "save_continue_adhaar_details");
        }
        console.log("name-" + name);
        // Call service function
        const userReg = await (0, partner_handler_1.saveContinueAdhaarDetails)(name, adhaar, mobile, address, dob);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Aadhaar details saved and continued successfully",
            userReg,
        }, "save_continue_adhaar_details");
    }
    catch (error) {
        error_logger_1.default.write({
            type: "save_continue_adhaar_details error :- ",
            error,
        });
        (0, response_1.serverError)(res, error);
    }
});
//user created-
router.post("/partner_user_created", async (req, res) => {
    try {
        const { email, mobile } = req.body;
        console.log("email-" + email);
        console.log("mobile-" + mobile);
        // Validate required fields
        if (!email || !mobile) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile ,name  is required",
            }, "partner_user_created");
        }
        // Call service function
        const userReg = await (0, partner_handler_1.userCreated)(email, mobile);
        // Build response data
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "User saved and continued successfully ",
            userReg,
        }, "partner_user_created");
    }
    catch (error) {
        error_logger_1.default.write({ type: "partner_user_created error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/dashboard", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { mobile } = body;
        if (!mobile) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number is required",
            }, "dashboard");
        }
        console.log("mobile -", mobile);
        const { userReg, totalCount, activeCount, aumSum } = await (0, partner_handler_1.dashboard)(mobile);
        // Hardcoded values (update if dynamic in future)
        const transcount = 199;
        const revenueCount = 199;
        const ucoCount = 199;
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: "Dashboard data fetched successfully",
            totalCount,
            activeCount,
            aumSum,
            transcount,
            revenueCount,
            ucoCount,
        }, "dashboard");
    }
    catch (error) {
        error_logger_1.default.write({ type: "dashboard error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//code of ujjwal singh
router.post("/getFolio", async (req, res) => {
    try {
        const { pan, scheme } = req.body;
        if (!pan || !scheme) {
            return res
                .status(400)
                .json({ message: "Both 'pan' and 'scheme' are required." });
        }
        const results = await (0, mfu_scheme_service_1.getFoliosByPanAndScheme)(pan, scheme);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "getFoliosByPanAndScheme");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getFoliosByPanAndScheme error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/investmentGetFolio", async (req, res) => {
    try {
        const { pan } = req.body;
        if (!pan) {
            return res.status(400).json({ message: "Both 'pan'  are required." });
        }
        const results = await (0, mfu_scheme_service_1.investmentGetFolio)(pan);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "getFoliosByPanAndScheme");
    }
    catch (error) {
        error_logger_1.default.write({ type: "investmentGetFolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//details of investment ledger page through pan By Aditya Gupta-\
router.post("/investmentGetFolioDtl", async (req, res) => {
    try {
        const { pan } = req.body;
        console.log(pan);
        if (!pan) {
            return res.status(400).json({ message: "Both 'pan'  are required." });
        }
        const results = await (0, partner_handler_1.investmentGetFolioDtl)({ pan });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "getFoliosByPanAndScheme");
    }
    catch (error) {
        error_logger_1.default.write({ type: "investmentGetFolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/portfolio/details", async (req, res) => {
    try {
        const { pan_no } = req.body;
        console.log("inside the api ");
        console.log("pan-" + pan_no);
        const results = await (0, partner_handler_1.portfolioDetail)({ pan_no });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : results ? 1 : 0,
        }, "viewPortfolioBySearch");
        console.log("inside the api- " + results);
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioBySearch error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//new api for Birthday
router.get("/birthdays", async (req, res) => {
    try {
        console.log("Fetching all birthday records");
        const results = await (0, partner_handler_1.BirthdaySearch)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : results ? 1 : 0,
        }, "BirthdaySearch");
        console.log("Birthday search results count: " + results.length);
    }
    catch (error) {
        error_logger_1.default.write({ type: "BirthdaySearch error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//changes done by aditya for the client list on the basis of partnerList,rm and admin
router.get("/portfolioDetails/:loginId/:rmId/:userTypeid?", async (req, res) => {
    try {
        const { loginId, rmId, userTypeid } = req.params;
        const results = await (0, partner_handler_1.portfolioDetails)(loginId, rmId, userTypeid);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "viewPortfolioData");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioData error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/getData", async (req, res) => {
    try {
        const { foliochk, sch_name } = req.body;
        if (!foliochk || !sch_name) {
            return res
                .status(400)
                .json({ message: "Both 'foliochk' and 'scheme' are required." });
        }
        const results = await (0, partner_handler_1.getDataByFolioAndScheme)(foliochk, sch_name);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "getDataByFolioAndScheme");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getDataByFolioAndScheme error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//fetching the basic details for reports-Aditya Gupta code
router.get("/getUserBasicDetails/:id", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { id } = req.params;
        const results = await (0, partner_handler_1.getUserBasicDetails)(id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "getUserBasicDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getUserBasicDetails error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
///new
router.post("/portfolio/detailsList", async (req, res) => {
    try {
        const { pan_no } = req.body;
        console.log("inside the api ");
        console.log("pan-" + pan_no);
        const results = await (0, partner_handler_1.portfolioDetailList)({ pan_no });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : results ? 1 : 0,
        }, "viewPortfolioBySearch");
        console.log("inside the api- " + results);
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioBySearch error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//ankit
router.post("/portfolio/detailsListAll", async (req, res) => {
    try {
        console.log("Fetching all portfolio details");
        const results = await (0, partner_handler_1.portfolioDetailListAll)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : results ? 1 : 0,
        }, "viewPortfolioListAll");
        console.log("Portfolio details fetched successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioListAll error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//ankit
// router.post('/portfolio/detailsByPanName', async (req, res) => {
//   try {
//     console.log("Fetching all portfolio details");
//     const { pan, inv_name } = req.body; // include inv_name
//     const results = await detailsByPanName({ pan, inv_name }); // pass both pan and inv_name
//     sendEncryptedResponse(
//       res,
//       {
//         data: results,
//         count: Array.isArray(results) ? results.length : (results ? 1 : 0),
//       },
//       "detailsByPanName"
//     );
//     console.log("Portfolio details fetched successfully");
//   } catch (error) {
//     ErrorLogger.write({ type: "detailsByPanName error :- ", error });
//     serverError(res, error);
//   }
// });
//Adming Dashboard Overview counts -
router.get("/adming-counts", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const results = await (0, partner_handler_1.getAdminCount)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "adming-counts");
    }
    catch (error) {
        error_logger_1.default.write({ type: "adming-counts error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//Rm dashboard count -
router.get("/rm-counts/:rm_id", async (req, res) => {
    try {
        const { rm_id } = req.params;
        const results = await (0, partner_handler_1.getRmCount)(rm_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "rm-counts");
    }
    catch (error) {
        error_logger_1.default.write({ type: "rm-counts error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.get("/partnerCount/:partnerId", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { partnerId } = req.params;
        const results = await (0, partner_handler_1.partnerCount)(partnerId);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "partnerCount");
    }
    catch (error) {
        error_logger_1.default.write({ type: "partnerCount error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.get("/partnerList", async (req, res) => {
    try {
        const results = await (0, partner_handler_1.partnerList)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "partnerList");
    }
    catch (error) {
        error_logger_1.default.write({ type: "partnerList error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//can details after registration done --
router.get("/getCanRegisDtl", async (req, res) => {
    try {
        const results = await (0, partner_handler_1.getCanRegisDtl)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getCanRegisDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getCanRegisDtl error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//API for Can Image Upload Section Done By Aditya Gupta
router.get("/getCanImageUploadDtl", async (req, res) => {
    try {
        const results = await (0, partner_handler_1.getCanImageUploadDtl)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getCanImageUploadDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getCanImageUploadDtl error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.get("/getChequeImage/:filename", async (req, res) => {
    try {
        const { filename } = req.params;
        console.log("filename-" + filename);
        // Absolute path to your chequeDoc folder
        const filepath = path_1.default.join(__dirname, "..", "..", "..", "src");
        const imagePath = path_1.default.join(filepath, "public", "chequeDoc", filename);
        // Send the file directly
        res.sendFile(imagePath, (err) => {
            if (err) {
                console.error("Error sending image:", err);
                res.status(404).json({ error: "File not found" });
            }
        });
    }
    catch (error) {
        console.error("Error fetching image:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
router.get("/getAllPartnerList", tokenMiddleWare, async (req, res) => {
    try {
        let query = { ...req.query, user: req.user };
        console.log("query-111111111111" + JSON.stringify(req.query));
        let allData = await (0, partner_handler_1.getAllPartnerList)(query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all partner list");
    }
    catch (error) {
        console.log(error, "EEEEEEEEEEEE");
        error_logger_1.default.write({ type: "getAllPartnerList error", error });
        (0, response_1.serverError)(res, error);
    }
});
router.put("/updatePartner/:id", tokenMiddleWare, async (req, res) => {
    try {
        let updateData = await (0, partner_handler_1.updatePartner)(req.body, req.params);
        updateData = JSON.parse(JSON.stringify(updateData[1][0]));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updateData, "Data Updated Successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "updatePartner error", error });
        (0, response_1.serverError)(res, error);
    }
});
// router.delete("/deactivatePartner/:id", tokenMiddleWare, async (req, res) => {
//   try {
//     const { id } = req.params;
//     // make a new function in investor handeler file and get find all investor by partner_id
//     //if data exits then throw error
//     const investors = await findInvestorsByPartnerId(id);
//     if ( investors.length > 0) {
//       throw alreadyExist(res, `Cannot deactivate partner`);
//     } else {
//       const result = await deactivatePartner(id);
//       sendEncryptedResponse(res, result, "deactivate-partner");
//     }
//   } catch (error) {
//     ErrorLogger.write({ type: "deactivatePartner error", error });
//     serverError(res, error);
//   }
// });
// router.delete("/deleteInvestor/:id", tokenMiddleWare, async (req, res) => {
//   try {
//     const results = await deleteInvestor(req.params);
//     sendEncryptedResponse(res, results, "delete Investor");
//   } catch (error) {
//     ErrorLogger.write({ type: "deleteInvestor error :- ", error });
//     serverError(res, error);
//   }
// });
router.get("/getAumRecordDtl/:pan", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { pan } = req.params;
        const results = await (0, partner_handler_1.getAumRecordDtl)(pan);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getAumRecordDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAumRecordDtl error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
// ankit -for portfolio valuation report chnages done by aditya gupta -23-08-2025
router.post("/portfolio/searchs", async (req, res) => {
    try {
        const { pan, rpt_date } = req.body;
        console.log("--------------------------------------------");
        console.log("pan--" + pan);
        console.log("--------------------------------------------");
        const results = await (0, partner_handler_1.portfolioSearchs)(pan, rpt_date);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            // count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "portfolio");
    }
    catch (error) {
        error_logger_1.default.write({ type: "portfolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//rm registration list -
router.get("/getrmList", async (req, res) => {
    try {
        const results = await (0, partner_handler_1.getrmList)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getrmList");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getrmList error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//birthday query api on the basis of the user type -
router.get("/userTypeBirthdayDtl/:userTypeId", async (req, res) => {
    try {
        const { userTypeId } = req.params;
        const results = await (0, partner_handler_1.getUserTypeBirthdayDtl)(userTypeId);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "userTypeBirthdayDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "userTypeBirthdayDtl error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//investor portfolio dropdown list --
router.get("/getInvestorPortfolioDtl/:userTypeId/:userId?", async (req, res) => {
    try {
        let { userTypeId, userId } = req.params;
        // Normalize blank values
        if (!userId || userId === "null" || userId === "undefined") {
            userId = null;
        }
        const results = await (0, partner_handler_1.getInvestorPortfolioDtl)(userTypeId, userId ?? null);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "viewPortfolioData");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioData error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.get("/getAcctHoldingPortfolioDtl/:inv_id", async (req, res) => {
    try {
        const { inv_id } = req.params;
        const results = await (0, partner_handler_1.getAcctHoldingPortfolioDtl)(inv_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "getAcctHoldingPortfolioDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAcctHoldingPortfolioDtl error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//getting the current status of the partner-
router.get("/fnGetPartnerCurrentStatus/:mobile_no", async (req, res) => {
    try {
        const { mobile_no } = req.params;
        const results = await (0, partner_handler_1.fnGetPartnerCurrentStatus)(mobile_no);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "fnGetPartnerCurrentStatus");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fnGetPartnerCurrentStatus error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.post("/getPartnerStatus", async (req, res) => {
    try {
        const { mobile, userType } = req.body;
        if (!mobile) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: "Mobile number is required",
            }, "get-partner-status");
        }
        const serviceResponse = await (0, partner_handler_1.getPartnerStatus)(mobile, userType);
        if (!serviceResponse.success) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
                status: "F",
                remark: serviceResponse.message,
                data: serviceResponse.data || null,
            }, "get-partner-status");
        }
        return (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            status: "S",
            remark: serviceResponse.message,
            data: serviceResponse.data,
        }, "get-partner-status");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-partner-status error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//investment ledger report with function query-
router.post("/getInvestmentLedgerData", async (req, res) => {
    try {
        const { pan, rpt_type, from_date, to_date } = req.body;
        const results = await (0, partner_handler_1.getInvestmentLedgerData)(pan, rpt_type, from_date, to_date);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getInvestmentLedgerData");
    }
    catch (error) {
        error_logger_1.default.write({ type: "portfolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//Taxation sheet 
router.post('/getTaxationSummaryData', async (req, res) => {
    try {
        const { pan, rpt_type, from_date, to_date } = req.body;
        const results = await (0, partner_handler_1.getTaxationSummaryData)(pan, rpt_type, from_date, to_date);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getInvestmentLedgerData");
    }
    catch (error) {
        error_logger_1.default.write({ type: "portfolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//Taxation sheet(Unrealised) by ankit
router.post('/getTaxationSummaryDataUnrealised', async (req, res) => {
    try {
        const { pan, date } = req.body;
        const results = await (0, partner_handler_1.getTaxationSummaryData1)(pan, date);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "getInvestmentLedgerData");
    }
    catch (error) {
        error_logger_1.default.write({ type: "portfolio error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
router.get("/getRmListDtl", async (req, res) => {
    try {
        console.log("----------------------------------------------------");
        const query = { ...req.query, user: req.user };
        const results = await (0, partner_handler_1.getRmListDtl)(query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: results }, "Got RM list details");
    }
    catch (error) {
        console.error(error, "EEEEEEEEEEEE");
        error_logger_1.default.write({ type: "getRmList error", error });
        (0, response_1.serverError)(res, error);
    }
});
// create investor as partner -Aditya Gupta
router.post('/convertInvToPartner', async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId) {
            return (0, encryptResponse_service_1.sendEncryptedResponse)(res, { success: false, msg: "userId is required", data: null }, "createUserRegistration");
        }
        const result = await (0, partner_handler_1.convertInvToPartner)(Number(userId));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "createUserRegistration");
    }
    catch (error) {
        error_logger_1.default.write({ type: "createUserRegistration fatal error :- ", error });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { success: false, msg: "Unexpected error", data: null }, "createUserRegistration");
    }
});
//sunil
router.post("/getSipCalendar", async (req, res) => {
    try {
        const { in_role, in_user_id, in_ason_date } = req.body;
        console.log("Inputs:", in_role, in_user_id, in_ason_date);
        const results = await (0, partner_handler_1.getSipCalendar)(in_role, in_user_id, in_ason_date);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: results }, "getSipCalendar");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getSipCalendar error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
//anklit
router.post("/getAumReport", async (req, res) => {
    try {
        const { in_role, in_from_date, in_to_date, in_pan } = req.body;
        console.log("Inputs:", in_role, in_from_date, in_to_date, in_pan);
        let pan = null;
        if (in_role === "RM" || in_role === "Partner" || in_role === "Investor") {
            pan = in_pan;
        }
        const results = await (0, partner_handler_1.getAumReport)(in_from_date, in_to_date, pan);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: results }, "getAumReport");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAumReport error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
// ankit
router.post("/getUserPanList", async (req, res) => {
    try {
        const { in_type } = req.body;
        if (!in_type || !["R", "P", "I"].includes(in_type)) {
            return res.status(400).json({ error: "Invalid type. Allowed values: R, P, I" });
        }
        const results = await (0, partner_handler_1.getUserPanList)(in_type);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: results }, "getUserPanList");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getUserPanList error :- ", error });
        (0, response_1.serverError)(res, error);
    }
});
module.exports = router;
