"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInvestmentLedgerData = exports.getPartnerStatus = exports.fnGetPartnerCurrentStatus = exports.getAcctHoldingPortfolioDtl = exports.getInvestorPortfolioDtl = exports.getUserTypeBirthdayDtl = exports.getrmList = exports.portfolioSearchs = exports.getAumRecordDtl = exports.updatePartner = exports.getAllPartnerList = exports.getCanImageUploadDtl = exports.getCanRegisDtl = exports.partnerList = exports.partnerCount = exports.getRmCount = exports.getAdminCount = exports.investmentGetFolioDtl = exports.portfolioDetailListAll = exports.portfolioDetailList = exports.getUserBasicDetails = exports.getDataByFolioAndScheme = exports.portfolioDetails = exports.BirthdaySearch = exports.portfolioDetail = exports.saveEmailLog = exports.dashboard = exports.userCreated = exports.saveContinueAdhaarDetails = exports.completeRegistration = exports.emailOtpVerification = exports.updateNominee = exports.nismUpload = exports.bankAccountNoVerificationWithoutMobile = exports.bankAccountNoVerification = exports.panVerificationLiteWithOutMobile = exports.panVerificationLite = exports.panVerificationWithOutMobile = exports.panVerification = exports.aadhaarOtpVerification = exports.aadhaarOtpVerificationWithOutMobile = exports.aadhaarVerificationWihtoutMobile = exports.aadhaarVerification = exports.mobileOtpVerification = exports.rmDashboardDetail = exports.mobileVerification = exports.getOrCreateRegistrationStatus = exports.getUserByEmail = exports.checkPassword = exports.tenantUserByEmail$ = void 0;
exports.getUserPanList = exports.getAumReport = exports.getSipCalendar = exports.convertInvToPartner = exports.getRmListDtl = exports.getTaxationSummaryData1 = exports.getTaxationSummaryData = void 0;
exports.getUserIdByMobile = getUserIdByMobile;
const sequelize_1 = require("sequelize");
const { MakeQuery } = require("../../services/model-service");
const sequelize_2 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const partner_model_1 = require("../../routes/partner/partner-model");
const cashfree_service_1 = require("../../routes/partner/cashfree.service");
const cashfree_service_2 = require("../../routes/partner/cashfree.service");
const cashfree_service_3 = require("../../routes/partner/cashfree.service");
const cashfree_service_4 = require("../../routes/partner/cashfree.service");
// import { validateOtpLog } from "../../service/otplog.service"
const partner_adhaar_req_model_1 = require("../../routes/partner/partner-adhaar-req-model");
const partner_adhaar_resp_model_1 = require("../../routes/partner/partner-adhaar-resp-model");
const partner_adhaar_otp_req_model_1 = require("../../routes/partner/partner-adhaar-otp-req-model");
const partner_adhaar_otp_resp_model_1 = require("../../routes/partner/partner-adhaar-otp-resp-model");
const otplog_model_1 = require("../../routes/partner/otplog.model");
const otplog_service_1 = require("../../services/otplog.service");
const control_db_1 = __importDefault(require("../../db/core/control-db"));
const PortfolioQueryBuilder_1 = require("./PortfolioQueryBuilder");
const InvestmentLedgerListQueryBuilder_1 = require("./InvestmentLedgerListQueryBuilder");
const folioListQueryBuilder_1 = require("./folioListQueryBuilder");
const constant_1 = require("../../utils/constant");
const mfu_service_1 = require("../../services/mfu.service");
const path_1 = __importDefault(require("path"));
const BirthdayQueryBuilder_1 = require("./BirthdayQueryBuilder");
const rmDashboardQueryBuilder_1 = require("./rmDashboardQueryBuilder");
const email_service2_1 = require("../../services/email.service2");
const date_fns_1 = require("date-fns");
const crypto_1 = require("crypto");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const sms_service_1 = require("../../services/sms.service");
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
const getOrCreateRegistrationStatus = (mobile) => {
    return partner_model_1.UserRegistration.findOrCreate({
        where: { mobile },
        defaults: {
            mobile,
        },
    });
};
exports.getOrCreateRegistrationStatus = getOrCreateRegistrationStatus;
const mobileVerification = async (mobile, userType) => {
    try {
        const otp = "123456";
        let msg = `Register User OTP - ${otp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
        //const composedMsg = `${otp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
        console.log("userType -", userType);
        console.log("mobile -", mobile);
        // keep mobile as string
        const existingUser = await init_control_db_1.Users.findOne({
            where: { mobile }, // no Number()
        });
        if (existingUser) {
            return {
                success: false,
                message: "Partner is already created with this mobile number",
            };
        }
        const [userReg, created] = await partner_model_1.UserRegistration.findOrCreate({
            where: { mobile },
            defaults: {
                mobile,
                userType,
                mobileVerified: 1,
            },
        });
        /*if (!created) {
          await userReg.update({
            userType,
            mobileVerified: 1,
          });
        }*/
        // Optional: send SMS here
        await sms_service_1.SmsService.sendSmsUsingNimbus(mobile, msg);
        return {
            success: true,
            message: created
                ? "Mobile registered and OTP sent successfully"
                : "Mobile updated and OTP sent successfully",
            data: { userReg, created },
        };
    }
    catch (error) {
        console.error("Error in mobileVerification:", error);
        return { success: false, message: error.message || "Something went wrong" };
    }
};
exports.mobileVerification = mobileVerification;
//ujjwal
///new RM dashboard service
const rmDashboardDetail = async () => {
    const builder = new rmDashboardQueryBuilder_1.rmDashboardQueryBuilder();
    return await control_db_1.default.query(builder.getQuery(), {
        type: sequelize_1.QueryTypes.SELECT,
    });
};
exports.rmDashboardDetail = rmDashboardDetail;
// src/utils/PortfolioQueryBuilder.ts
//OTP verification -
const mobileOtpVerification = async (mobile, userType, otp) => {
    console.log("mobile =", mobile);
    console.log("userType =", userType);
    if (otp) {
        // OTP Verification Flow
        console.log("otp =", otp);
        // 🔎 Find existing user registration
        const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
        console.log("userReg =", userReg);
        if (!userReg) {
            throw new Error("Registration Status not found");
        }
        // Validate the OTP from logs
        // await validateOtpLog({
        //   userId: 0,
        //   mobile,
        //   otp,
        //   purpose: 'partner_registration',
        // });
        // Mark mobile as verified
        await userReg.update({
            mobileVerified: 1,
            mobileVerifiedAt: new Date(),
            userType,
        });
        return { userReg, verified: true };
    }
    else {
        // OTP Generation and SMS Flow
        const generatedOtp = "123456"; // In production, generate a random OTP
        const expiresInMinutes = 10;
        const composedMsg = `${generatedOtp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
        // Optionally send SMS
        // await SmsService.sendSmsUsingNimbus(mobile, composedMsg);
        // Find existing or create new registration
        const [userReg, created] = await partner_model_1.UserRegistration.findOrCreate({
            where: { mobile },
            defaults: {
                mobile,
                userType,
                mobileVerified: 0, // Not verified until OTP is validated
            },
        });
        // If existing record found, update userType
        if (!created) {
            await userReg.update({ userType });
        }
        return { userReg, created, otpSent: true };
    }
};
exports.mobileOtpVerification = mobileOtpVerification;
//code with save code of req and resp--
const aadhaarVerification = async (mobile, aadhaar) => {
    try {
        console.log("mobile -", mobile);
        console.log("aadhaar -", aadhaar);
        // Check for existing registration
        const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
        if (!userReg) {
            throw new Error("Registration Status not found");
        }
        // Log that we're saving the request
        console.log("Saving Aadhaar verification request...");
        await partner_adhaar_req_model_1.PartnerAdhaarReqDtl.create({
            mobile,
            adhaar: aadhaar,
            createdAt: new Date(),
        });
        // Simulate / call Aadhaar OTP API
        const otp = "123456";
        const expiresInMinutes = 10;
        console.log("Calling sendAadhaarOtp service...");
        const aadhaarResponse = await (0, cashfree_service_1.sendAadhaarOtp)(aadhaar);
        console.log("OTP sent to Aadhaar:", aadhaar, "OTP:", otp);
        // Log the response in DB
        console.log("Saving Aadhaar verification response...");
        await partner_adhaar_resp_model_1.PartnerAdhaarResDtl.create({
            mobile,
            aadhaar,
            responseData: aadhaarResponse,
            createdAt: new Date(),
        });
        // Update user record
        await userReg.update({
            aadhaar,
            aadhaarVerified: 0,
        });
        // Return consistent result
        return [userReg, aadhaarResponse];
    }
    catch (err) {
        console.log("Aaaadhar error =============", err);
        return err;
    }
};
exports.aadhaarVerification = aadhaarVerification;
const aadhaarVerificationWihtoutMobile = async (aadhaar) => {
    console.log("aadhaar -", aadhaar);
    // Log that we're saving the request
    console.log("Saving Aadhaar verification request...");
    await partner_adhaar_req_model_1.PartnerAdhaarReqDtl.create({
        mobile: "0",
        adhaar: aadhaar,
        createdAt: new Date(),
    });
    // Simulate / call Aadhaar OTP API
    const otp = "123456";
    const expiresInMinutes = 10;
    console.log("Calling sendAadhaarOtp service...");
    const aadhaarResponse = await (0, cashfree_service_1.sendAadhaarOtp)(aadhaar);
    console.log("OTP sent to Aadhaar:", aadhaar, "OTP:", otp);
    // Return consistent result
    return aadhaarResponse;
};
exports.aadhaarVerificationWihtoutMobile = aadhaarVerificationWihtoutMobile;
const aadhaarOtpVerificationWithOutMobile = async (aadhaar, otp, ref_id) => {
    console.log("aadhaar -", aadhaar);
    console.log("otp -", otp);
    console.log("ref_id -", ref_id);
    // Save request
    console.log("Saving Aadhaar OTP verification request...");
    await partner_adhaar_otp_req_model_1.PartnerAadhaarOtpReqDtl.create({
        mobile: "0",
        aadhaar,
        otp,
        refId: ref_id,
        createdAt: new Date(),
    });
    // Verify Aadhaar OTP with external service
    const aadhaarResponse = await (0, cashfree_service_2.verifyAadhaarOtp)(otp, ref_id);
    // Optionally log response
    console.log("Aadhaar verification response:", aadhaarResponse);
    console.log("Saving Aadhaar OTP verification response...");
    await partner_adhaar_otp_resp_model_1.PartnerAadhaarOtpResDtl.create({
        mobile: "0",
        aadhaar,
        otp,
        refId: ref_id,
        responseData: aadhaarResponse,
        createdAt: new Date(),
    });
    // Return consistent result
    return aadhaarResponse;
};
exports.aadhaarOtpVerificationWithOutMobile = aadhaarOtpVerificationWithOutMobile;
const aadhaarOtpVerification = async (mobile, aadhaar, otp, ref_id) => {
    console.log("mobile -", mobile);
    console.log("aadhaar -", aadhaar);
    console.log("otp -", otp);
    console.log("ref_id -", ref_id);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Save request
    console.log("Saving Aadhaar OTP verification request...");
    await partner_adhaar_otp_req_model_1.PartnerAadhaarOtpReqDtl.create({
        mobile,
        aadhaar,
        otp,
        refId: ref_id,
        createdAt: new Date(),
    });
    // Verify Aadhaar OTP with external service
    const aadhaarResponse = await (0, cashfree_service_2.verifyAadhaarOtp)(otp, ref_id);
    // Optionally log response
    console.log("Aadhaar verification response:", aadhaarResponse);
    console.log("Saving Aadhaar OTP verification response...");
    await partner_adhaar_otp_resp_model_1.PartnerAadhaarOtpResDtl.create({
        mobile,
        aadhaar,
        otp,
        refId: ref_id,
        responseData: aadhaarResponse,
        createdAt: new Date(),
    });
    // Update user registration record as verified
    await userReg.update({
        aadhaar,
        aadhaarVerified: 1,
        aadhaarVerifiedAt: new Date(),
    });
    // Return consistent result
    return [userReg, aadhaarResponse];
};
exports.aadhaarOtpVerification = aadhaarOtpVerification;
//PAN
const panVerification = async (mobile, pan, name) => {
    console.log("mobile -", mobile);
    console.log("pan -", pan);
    console.log("name -", name);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Call PAN verification service
    console.log("Inside the PAN verification service");
    const panResponse = await (0, cashfree_service_3.verifyPan)(pan, name);
    // Log verification response
    console.log(`PAN verification response:`, panResponse);
    // Update user record with PAN info
    await userReg.update({
        pan,
        panVerified: 1,
        panVerifiedAt: new Date(),
    });
    // Return consistent result
    return [userReg, panResponse];
};
exports.panVerification = panVerification;
const panVerificationWithOutMobile = async (pan, name) => {
    console.log("pan -", pan);
    console.log("name -", name);
    // Call PAN verification service
    console.log("Inside the PAN verification service");
    const panResponse = await (0, cashfree_service_3.verifyPan)(pan, name);
    // Log verification response
    console.log(`PAN verification response:`, panResponse);
    // Return consistent result
    return [panResponse];
};
exports.panVerificationWithOutMobile = panVerificationWithOutMobile;
const panVerificationLite = async (mobile, pan, name, dob) => {
    console.log("mobile -", mobile);
    console.log("pan -", pan);
    console.log("name -", name);
    console.log("dob -", dob);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    const uniqueId = generateUniqueId(mobile, pan);
    console.log(uniqueId); // Example output: "9812341698765432100"
    // Call PAN verification service
    console.log("Inside the PAN verification service");
    const panResponse = await (0, cashfree_service_1.verifyPanLite)(uniqueId, pan, name, dob);
    // Log verification response
    console.log(`PAN verification response:`, panResponse);
    // Update user record with PAN info
    await userReg.update({
        pan,
        panVerified: 1,
        panVerifiedAt: new Date(),
    });
    // Return consistent result
    return [userReg, panResponse];
};
exports.panVerificationLite = panVerificationLite;
const panVerificationLiteWithOutMobile = async (pan, name, dob) => {
    console.log("pan -", pan);
    console.log("name -", name);
    console.log("dob -", dob);
    const mobile = "7555";
    const uniqueId = generateUniqueId(mobile, pan);
    console.log(uniqueId); // Example output: "9812341698765432100"
    // Call PAN verification service
    console.log("Inside the PAN verification service");
    const panResponse = await (0, cashfree_service_1.verifyPanLite)(uniqueId, pan, name, dob);
    // Log verification response
    console.log(`PAN verification response:`, panResponse);
    // Return consistent result
    return panResponse;
};
exports.panVerificationLiteWithOutMobile = panVerificationLiteWithOutMobile;
const bankAccountNoVerification = async (mobile, bankAcNo, bankAcIfsc, bankAcNameInBank) => {
    console.log("mobile -", mobile);
    console.log("bankAcNo -", bankAcNo);
    console.log("bankAcIfsc -", bankAcIfsc);
    console.log("bankAcNameInBank -", bankAcNameInBank);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Call Bank verification service
    console.log("Inside the Bank verification service");
    const bankVerificationResponse = await (0, cashfree_service_4.verifyBank)(bankAcNo, bankAcIfsc, bankAcNameInBank, mobile);
    // Log verification response
    console.log(`Bank verification response:`, bankVerificationResponse);
    // Update user record with bank account info
    await userReg.update({
        bankAcNo,
        bankAcIfsc,
        bankAcNameInBank,
        bankAcNoVerified: 1,
        bankAcNoVerifiedAt: new Date(),
    });
    // Return consistent result
    return [userReg, bankVerificationResponse];
};
exports.bankAccountNoVerification = bankAccountNoVerification;
const bankAccountNoVerificationWithoutMobile = async (mobile, bankAcNo, bankAcIfsc, bankAcNameInBank) => {
    console.log("mobile -", mobile);
    console.log("bankAcNo -", bankAcNo);
    console.log("bankAcIfsc -", bankAcIfsc);
    console.log("bankAcNameInBank -", bankAcNameInBank);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Call Bank verification service
    console.log("Inside the Bank verification service");
    const bankVerificationResponse = await (0, cashfree_service_4.verifyBank)(bankAcNo, bankAcIfsc, bankAcNameInBank, mobile);
    // Log verification response
    console.log(`Bank verification response:`, bankVerificationResponse);
    // Update user record with bank account info
    await userReg.update({
        bankAcNo,
        bankAcIfsc,
        bankAcNameInBank,
        bankAcNoVerified: 1,
        bankAcNoVerifiedAt: new Date(),
    });
    // Return consistent result
    return bankVerificationResponse;
};
exports.bankAccountNoVerificationWithoutMobile = bankAccountNoVerificationWithoutMobile;
//nismUpload
const nismUpload = async (mobile, nismDoc, arn_no, euin_no) => {
    console.log("mobile -", mobile);
    console.log("nismDoc -", nismDoc);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Log upload action
    console.log("Inside the NISM document upload service");
    // Update user record with NISM document info
    await userReg.update({
        nism: nismDoc,
        nismVerified: 1,
        nismVerifiedAt: new Date(),
        arn_no: arn_no,
        euin_no: euin_no,
    });
    // Return consistent result
    return userReg;
};
exports.nismUpload = nismUpload;
//Update Nominee-
const updateNominee = async (mobile, nomineeName, nomineeRelation, nomineeType, nomineeDob, nomineePan) => {
    console.log("mobile -", mobile);
    console.log("nomineeName -", nomineeName);
    console.log("nomineeRelation -", nomineeRelation);
    console.log("nomineeType -", nomineeType);
    console.log("nomineeDob -", nomineeDob);
    console.log("nomineePan -", nomineePan);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Log update action
    console.log("Inside the nominee update service");
    // Update user record with nominee info
    await userReg.update({
        nomineeName,
        nomineeRelation,
        nomineeType,
        nomineeDob: nomineeDob ? new Date(nomineeDob) : null,
        nomineePan,
        nomineeCreatedAt: new Date(),
    });
    // Return consistent result
    return userReg;
};
exports.updateNominee = updateNominee;
const emailOtpVerification = async (mobile, email, otp) => {
    console.log("mobile -", mobile);
    console.log("email -", email);
    console.log("otp -", otp);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Log action
    console.log("Inside the email OTP verification service");
    const userId = await getUserIdByMobile(mobile);
    console.log("userId-" + userId);
    // Validate OTP
    await (0, otplog_service_1.validateOtpLog)({
        userId,
        mobile,
        otp,
        purpose: "Email Verification",
    });
    //console.log("OTP validated successfully:", otpValidationResult);
    // Update user record with email verification info
    await userReg.update({
        emailVerified: 1,
        emailVerifiedAt: new Date(),
    });
    console.log(`User email verified for mobile: ${mobile}`);
    // Return consistent result
    return 1;
};
exports.emailOtpVerification = emailOtpVerification;
//complete registration-
const completeRegistration = async (mobile, password) => {
    console.log("mobile -", mobile);
    console.log("password -", password);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Log action
    console.log("Inside the complete registration service");
    // Check if user already exists
    const existingUser = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (existingUser) {
        throw new Error("User already exists");
    }
    // Determine user role
    let userRole = "";
    if (userReg.userType === 1) {
        userRole = "partner";
    }
    else if (userReg.userType === 2) {
        userRole = "investor";
    }
    // Hash password
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    // Create User
    const user = await partner_model_1.UserRegistration.create({
        mobile,
        //password: hashedPassword,
        // role: userRole,
        // userType: userReg.userType,
        // email: userReg.email,
        // address: null,
        // cityId: null,
        // pincode: null,
        // isActive: 1,
    });
    // Log user creation
    console.log(`User created with ID: ${user.userId}`);
    // Update UserRegistration
    await userReg.update({
        userCreated: 1,
        userId: user.userId,
        userCreatedAt: new Date(),
    });
    // Return created user
    return user;
};
exports.completeRegistration = completeRegistration;
const saveContinueAdhaarDetails = async (name, adhaar, mobile, address, dob) => {
    console.log("name -", name);
    console.log("adhaar -", adhaar);
    console.log("mobile -", mobile);
    console.log("address -", address);
    console.log("dob -", dob);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    // Log action
    console.log("Inside the Aadhaar details saving service");
    // Update user record with Aadhaar details
    await userReg.update({
        adhaarName: name,
        adhaarDob: dob,
        adhaarAddress: address,
        aadhaarVerified: 1,
    });
    // Log update
    console.log(`Aadhaar details saved for mobile: ${mobile}`);
    // Return updated user
    return userReg;
};
exports.saveContinueAdhaarDetails = saveContinueAdhaarDetails;
//User created-
const userCreated = async (
// name: string,
email, mobile) => {
    console.log("mobile -", mobile);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    const name = userReg.adhaarName;
    console.log("Picked Aadhaar Name:", name);
    // Log action
    console.log("Inside the Aadhaar details saving service");
    const mobile_num = parseInt(mobile, 10);
    let newUser = await init_control_db_1.Users.findOne({
        where: {
            [sequelize_2.Op.or]: [{ email: email }, { mobile: mobile_num }],
        },
    });
    if (newUser) {
        newUser = JSON.parse(JSON.stringify(newUser));
    }
    const plainassword = (0, crypto_1.randomBytes)(6).toString("base64");
    if (!newUser) {
        newUser = await init_control_db_1.Users.create({
            name,
            email,
            mobile: mobile_num,
            password: plainassword,
            isActive: true,
            isPartner: true,
            roleId: constant_1.ROLE.partner,
            isEmailOTPVerified: true,
            isMobileOTPVerified: true,
            emailOTP: null,
            mobileOTP: null,
            loginOTP: null,
            tempPassword: null,
            isTempPasswordReq: false,
            fcmToken: null,
            refreshToken: false,
            deviceId: null,
            userTypeId: 4,
            //createdBy: 0,
            modifiedBy: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
    }
    await init_control_db_1.UserMapping.create({
        user_id: newUser.id,
        role_id: constant_1.ROLE.partner,
        userType_id: constant_1.USER_TYPE.partner,
        ref_id: userReg.regId,
    });
    // Update UserRegistration record with linkage if you want
    await userReg.update({
        userCreatedAt: new Date(),
        userCreated: 1,
        userId: newUser.id,
    });
    // Log update
    console.log(`User details saved for mobile: ${mobile}`);
    // Email content with password instead of OTP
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
          .otp-box { font-size: 28px; color: #007bff; font-weight: bold; letter-spacing: 2px; background: #eef4ff; padding: 15px 0; border-radius: 6px; margin: 20px 0; }
          .message { font-size: 15px; color: #555; margin: 10px 0 20px; }
          .footer { font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 15px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">
            <img src="https://vedantasset.com/wp-content/uploads/2024/03/cropped-vedant-asset-logo.webp" alt="Vedant Asset Logo" />
          </div>
          <div class="title">Your Account Credentials</div>
          <div class="message">Dear ${name},</div>
          <div class="message">Your account has been successfully created. Please use the password below to log in:</div>
          <div class="otp-box">${plainassword}</div>
          <div class="message">We recommend changing your password after your first login.</div>
          <div class="footer">
            © ${new Date().getFullYear()} Vedant Asset Limited. All rights reserved.
          </div>
        </div>
      </body>
    </html>`;
    // Send email
    await (0, email_service2_1.sendEmail)(email, "Customer", "Your Account Password", htmlContent);
    // Return updated user
    return userReg;
};
exports.userCreated = userCreated;
// Helper function to generate unique ID
const generateUniqueId = (mobile, pan) => {
    // Get first 2 digits of mobile
    const mobileDigits = String(mobile).substring(0, 2);
    // Get last 4 digits of PAN (remove spaces and make uppercase)
    const cleanedPan = String(pan).replace(/\s+/g, "").toUpperCase();
    const panDigits = cleanedPan.substring(cleanedPan.length - 4);
    // Generate a unique number (timestamp + random 4 digits)
    const uniqueNumber = Date.now() + Math.floor(Math.random() * 10000);
    return `${mobileDigits}${panDigits}${uniqueNumber}`;
};
const dashboard = async (mobile) => {
    console.log("mobile -", mobile);
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    const totalCount = await init_control_db_1.Users.count();
    const aumSum = await init_control_db_1.GoalPlan.sum("target_amt");
    const activeCount = await init_control_db_1.Users.count({
        where: { isActive: "true" },
    });
    //const activeCount = await Users.count({ WHERE "Users"."isActive" = 'active' });
    console.log(`Total: ${totalCount}, Active: ${activeCount}`);
    return {
        userReg,
        totalCount,
        activeCount,
        aumSum,
    };
};
exports.dashboard = dashboard;
const saveEmailLog = async (mobile, email, otp) => {
    console.log("mobile -", mobile);
    console.log("email -", email);
    console.log("otp -", otp);
    // Check for existing registration
    const userReg = await partner_model_1.UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
        throw new Error("Registration Status not found");
    }
    console.log("Inside the email verification service");
    const userId = await getUserIdByMobile(mobile);
    try {
        const newOtpLog = await otplog_model_1.OtpLog.create({
            userId: userId,
            mobile,
            email,
            otp,
            purpose: "Email Verification",
            expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            attempts: 0,
            isUsed: 0,
            status: 1,
        });
        console.log(` OTP log saved in memory:`, newOtpLog.toJSON());
        // Force a fresh read
        const check = await otplog_model_1.OtpLog.findByPk(newOtpLog.otpId);
        if (!check) {
            console.error("Row NOT in DB immediately after create!");
        }
        else {
            console.log("Freshly loaded from DB:", check.toJSON());
        }
    }
    catch (error) {
        console.error(`Error saving OTP log:`, error);
        throw error;
    }
    try {
        await userReg.update({
            email,
            aadhaarVerified: 0,
        });
        console.log(`User record updated with new email for mobile: ${mobile}`);
    }
    catch (error) {
        console.error(` Error updating user record:`, error);
        throw error;
    }
    return 1;
};
exports.saveEmailLog = saveEmailLog;
async function getUserIdByMobile(mobile) {
    const userReg = await partner_model_1.UserRegistration.findOne({
        where: { mobile },
        attributes: ["regId"],
    });
    if (!userReg) {
        throw new Error(`User not found for mobile ${mobile}`);
    }
    return userReg.regId;
}
const portfolioDetail = async (filters) => {
    const builder = new PortfolioQueryBuilder_1.PortfolioQueryBuilder(filters.pan_no);
    return await control_db_1.default.query(builder.getQuery(), {
        type: sequelize_1.QueryTypes.SELECT,
        replacements: { pan_no: filters.pan_no },
    });
};
exports.portfolioDetail = portfolioDetail;
//new service for RM Dashboard
/*export const rmDashboardDetail = async (): Promise<any[]> => {
  const builder = new rmDashboardQueryBuilder();

  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
  });
};*/
//new service class for birthday
const BirthdaySearch = async () => {
    const builder = new BirthdayQueryBuilder_1.BirthdayQueryBuilder();
    return await control_db_1.default.query(builder.getQuery(), {
        type: sequelize_1.QueryTypes.SELECT,
    });
};
exports.BirthdaySearch = BirthdaySearch;
const portfolioDetails = async (loginId, rmId, userTypeid) => {
    console.log("loginId - " + loginId);
    console.log("rmId - " + rmId);
    console.log("userTypeid - " + userTypeid);
    let query = "";
    let replacements = {};
    if ((loginId === "0" || !loginId) &&
        (rmId === "0" || !rmId) &&
        (userTypeid === "1" || !userTypeid)) {
        console.log("query");
        query = `SELECT * FROM fn_get_client_dtl_user(null,null,2)`;
        console.log("query");
    }
    else if (loginId && loginId !== "0" && (!rmId || rmId === "0")) {
        query = `SELECT * FROM fn_get_client_dtl_user(:partnerId, null,null)`;
        replacements = { partnerId: loginId };
    }
    else if (rmId && rmId !== "0" && (!loginId || loginId === "0")) {
        query = `SELECT * FROM fn_get_client_dtl_user(null, :rmId,null)`;
        replacements = { rmId };
    }
    else {
        query = `SELECT * FROM fn_get_client_dtl_user(:partnerId, :rmId, null)`;
        replacements = { partnerId: loginId, rmId };
    }
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error(`Error showing details`, error);
        throw error;
    }
};
exports.portfolioDetails = portfolioDetails;
const getDataByFolioAndScheme = async (foliochk, sch_name) => {
    const query = `SELECT * FROM cam_investor_details_wbr9 WHERE foliochk = :foliochk AND sch_name = :sch_name `;
    try {
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
            replacements: { foliochk, sch_name },
        });
        return results;
    }
    catch (error) {
        console.error(`Error fetching all data by pan and scheme:`, error);
        throw error;
    }
};
exports.getDataByFolioAndScheme = getDataByFolioAndScheme;
const getUserBasicDetails = async (id) => {
    const query = `select ubd.id as investor_id,ubd."name",ubd.pan_no  from "UserBasicDetail" ubd where ubd.user_id = :id `;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { id: id.trim().toUpperCase() },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("query-" + query);
        return results;
    }
    catch (error) {
        console.error(`Error searching by ID ${id}:`, error);
        throw error; // this ensures function always throws or returns
    }
};
exports.getUserBasicDetails = getUserBasicDetails;
////new
const portfolioDetailList = async (filters) => {
    let whereClause = "WHERE 1=1";
    const replacements = {};
    if (filters.pan_no) {
        whereClause += " AND pan_no = :pan_no";
        replacements.pan_no = filters.pan_no;
    }
    console.log("pan-" + whereClause);
    try {
        const builder = new folioListQueryBuilder_1.folioListQueryBuilder(whereClause);
        return await control_db_1.default.query(builder.getQuery(), {
            type: sequelize_1.QueryTypes.SELECT,
            replacements: { pan_no: filters.pan_no },
        });
    }
    catch (error) {
        console.error(`Error fetching portfolio data by filters:`, error);
        throw error;
    }
};
exports.portfolioDetailList = portfolioDetailList;
//ankit
const portfolioDetailListAll = async () => {
    try {
        // Query for cam_investor_details_wbr9 table
        const camQuery = `SELECT * FROM cam_investor_details_wbr9`;
        // Query for kafintech_trxn_report table with column mapping
        const kafinQuery = `
      SELECT 
        NULL AS id,
        fmcode AS amc_code,
        td_acno AS folio_no,
        td_scheme AS scheme_code,
        funddesc AS scheme_name,
        invname AS investor_name,
        pan1 AS pan,
        NULL AS email,
        NULL AS mobile,
        NULL AS address,
        NULL AS city,
        NULL AS state,
        NULL AS pin_code,
        NULL AS bank_name,
        NULL AS bank_account,
        NULL AS ifsc_code,
        NULL AS nominee_name,
        NULL AS nominee_relation,
        NULL AS euin,
        NULL AS kyc_status,
        NULL AS ckyc_id,
        NULL AS created_at,
        NULL AS updated_at
      FROM kafintech_trxn_report
      GROUP BY fmcode, td_acno, td_scheme, funddesc, invname, pan1
    `;
        // Execute both queries in parallel
        const [camResults, kafinResults] = await Promise.all([
            control_db_1.default.query(camQuery, { type: sequelize_1.QueryTypes.SELECT }),
            control_db_1.default.query(kafinQuery, { type: sequelize_1.QueryTypes.SELECT }),
        ]);
        // Combine results from both tables
        const combinedResults = [...camResults, ...kafinResults];
        return combinedResults;
    }
    catch (error) {
        console.error("Error fetching all portfolio data:", error);
        throw error;
    }
};
exports.portfolioDetailListAll = portfolioDetailListAll;
//chnages done by Aditya Gupta with kafintech and cam -
// export const investmentGetFolioDtl = async (pan: string): Promise<any[]> => {
//   console.log("pan---"+pan);
//    const builder = new PortfolioQueryBuilder(pan);
//   return await db.query(builder.getQuery(), {
//     type: QueryTypes.SELECT,
//     replacements: { pan: pan },
//   });
//   // const query = `SELECT * FROM cam_investor_details_wbr9 WHERE pan_no = :pan `;
//   // try {
//   //   const results = await db.query(query, {
//   //     type: QueryTypes.SELECT,
//   //     replacements: { pan },
//   //   });
//   //   return results as any[];
//   // } catch (error) {
//   //   console.error(`Error fetching folio numbers by pan:`, error);
//   //   throw error;
//   // }
// };
const investmentGetFolioDtl = async (filters) => {
    console.log("pan---" + filters.pan);
    const builder = new InvestmentLedgerListQueryBuilder_1.InvestmentLedgerListQueryBuilder(filters.pan);
    // Get the query
    const query = builder.getQuery();
    console.log("Executing SQL Query:", query);
    console.log("Replacements:", { pan_no: filters.pan });
    return await control_db_1.default.query(builder.getQuery(), {
        type: sequelize_1.QueryTypes.SELECT,
        replacements: { pan_no: filters.pan },
    });
};
exports.investmentGetFolioDtl = investmentGetFolioDtl;
const getAdminCount = async () => {
    const query = `
 SELECT 
      (
       select count(*) as total_clients from "Users" u inner join "InvestorRegistration" ir on ir.user_id=u.id
where u."userTypeId" =2
      ) AS total_clients,
       (
     select count(*) as active_investor from "Users" u inner join "InvestorRegistration" ir on ir.user_id=u.id
where u."userTypeId" =2 and u."isActive" =true )AS active_investor,
      (
        SELECT COALESCE(SUM(CAST(rupee_bal AS numeric)), 0)
        FROM cam_investor_details_wbr9
      ) AS total_aum,
      (
        SELECT ROUND(COALESCE(SUM(CAST(rupee_bal AS numeric)), 0) * 0.005, 2)
        FROM cam_investor_details_wbr9
      ) AS total_revenue,
      (
        select count(*) 
from user_registrations ur
where is_delete = false) as total_partner,
(select count(*) as total_active_partner from "Users" u 
where u."userTypeId" =4 and u."isActive" =true) as total_active_partner,
(select count(*) as total_rm 
 from "RMRegistration" r
) as total_rm,
(select count(*) as total_active_rm from "Users" u 
where u."userTypeId" =3 and u."isActive" =true) as total_active_rm;
  `;
    try {
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error("Error fetching admin counts:", error);
        throw error;
    }
};
exports.getAdminCount = getAdminCount;
const getRmCount = async (rm_id) => {
    console.log("rm_id-" + rm_id);
    const query = `select count(*) as total_investor,'-1' as total_aum,'-1' as total_transaction
   from "InvestorRegistration" ir where ir.rm_id =:rm_id ; `;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { rm_id: rm_id },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("query-" + query);
        return results;
    }
    catch (error) {
        console.error(`Error searching by ID ${rm_id}:`, error);
        throw error;
    }
};
exports.getRmCount = getRmCount;
const partnerCount = async (partnerId) => {
    console.log("partnerId-" + partnerId);
    const query = `SELECT 
      (
       select count(*) as total_partner from "InvestorRegistration" ir where ir.partner_id =:partnerId
      ) AS total_partner,
       (
     select count(*) as total_active_partner from "InvestorRegistration" ir 
inner join "Users" u on u.id =ir.user_id 
where ir.partner_id =:partnerId and u."isActive" =true )AS total_active_partner,
      (
        SELECT COALESCE(SUM(CAST(rupee_bal AS numeric)), 0)
        FROM cam_investor_details_wbr9 c
         inner join "InvestorRegistration" ir on ir.pan_no  =c.pan_no
        and ir.partner_id =:partnerId
      ) AS total_aum,
      (
        SELECT ROUND(COALESCE(SUM(CAST(rupee_bal AS numeric)), 0) * 0.001, 2)
        FROM cam_investor_details_wbr9 c
         inner join "InvestorRegistration" ir on ir.pan_no  =c.pan_no
        and ir.partner_id =:partnerId
      ) AS total_revenue
     ; `;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { partnerId: partnerId },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("query-" + query);
        return results;
    }
    catch (error) {
        console.error(`Error searching by ID ${partnerId}:`, error);
        throw error; // this ensures function always throws or returns
    }
};
exports.partnerCount = partnerCount;
const partnerList = async () => {
    try {
        const query = `select * from "Users" where "isPartner" is true`;
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error("Error fetching all portfolio data:", error);
        throw error;
    }
};
exports.partnerList = partnerList;
const getCanRegisDtl = async () => {
    try {
        const query = `select crr.can_number,bad.cancelled_cheque,ir."name",ir.reg_mobile,ir.reg_email from "InvestorRegistration" ir
inner join can_register_response crr on crr.pan_no =ir.pan_no
inner join "BankAccountDetail" bad on bad.investor_id = ir.id
where ir.pan_no ='ADAPA1017B' `;
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};
exports.getCanRegisDtl = getCanRegisDtl;
const getCanImageUploadDtl = async () => {
    try {
        const query = `select crr.can_number, bad.cancelled_cheque from "InvestorRegistration" ir
    inner join can_register_response crr on crr.pan_no = ir.pan_no
    inner join "BankAccountDetail" bad on bad.investor_id = ir.id
    where ir.pan_no = 'ADAPA1017B'`;
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        if (results.length === 0) {
            console.log("No results found");
            return results;
        }
        // Get values from first result
        const { can_number, cancelled_cheque } = results[0];
        console.log("Cancelled Cheque:", cancelled_cheque);
        console.log("CAN Number:", can_number);
        const filepath = path_1.default.join(__dirname, "..", "..", "..", "src");
        const imagePath = path_1.default.join(filepath, "public", "chequeDoc", cancelled_cheque);
        console.log("Directory Name :=", imagePath);
        console.log("Uploading file:", imagePath);
        const result = await (0, mfu_service_1.APIUploadServerImageService)({
            param1: "VEDANTECUAT",
            param2: "NWbbHpz1kHpDjBBCHV8z7A==",
            param3: "40008I",
            param4: "ECAN",
            param5: "AD",
            param6: can_number,
            param8: "1#PC",
            imagePath: imagePath,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};
exports.getCanImageUploadDtl = getCanImageUploadDtl;
const getAllPartnerList = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: partner_model_1.UserRegistration,
    });
    const userTypeData = query?.user?.userTypeData;
    if (userTypeData) {
        if (userTypeData.RM) {
            modelOption.push({ rm_id: userTypeData.RM.id });
        }
    }
    let customFilter = query.filters ? JSON.parse(query.filters) : query.filters;
    if (customFilter) {
        if (customFilter.adhaarName) {
            const stepFromIndex = modelOption.findIndex((item) => {
                return "adhaarName" in item;
            });
            if (stepFromIndex > -1) {
                modelOption.splice(stepFromIndex, 1);
            }
            modelOption.push({
                adhaar_name: { [sequelize_2.Op.like]: `%${customFilter.adhaarName}%` },
            });
        }
    }
    if (query.filters && customFilter.is_delete == true) {
        modelOption.push({ is_delete: true });
    }
    else {
        modelOption.push({ is_delete: false });
    }
    let includeOption = [
        {
            model: init_control_db_1.RMRegistration,
            attributes: ["id", "Name"],
        },
    ];
    if (forExcel) {
        return partner_model_1.UserRegistration.findAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: [["regId", "DESC"]],
            raw: true,
        });
    }
    else {
        return partner_model_1.UserRegistration.findAndCountAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: [["regId", "DESC"]],
            raw: true,
            limit,
            offset,
        });
    }
};
exports.getAllPartnerList = getAllPartnerList;
const updatePartner = (body, params) => {
    return partner_model_1.UserRegistration.update(body, {
        where: { regId: params.id },
    });
};
exports.updatePartner = updatePartner;
const getAumRecordDtl = async (pan) => {
    console.log("pan-" + pan);
    const query = `SELECT * FROM get_investor_details(:pan);`;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { pan: pan },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("query-" + query);
        return results;
    }
    catch (error) {
        console.error(`Error searching by ID ${pan}:`, error);
        throw error; // this ensures function always throws or returns
    }
};
exports.getAumRecordDtl = getAumRecordDtl;
const portfolioSearchs = async (pan, rpt_date) => {
    try {
        console.log("pan -", pan);
        // Decide the date to use
        const finalDate = rpt_date?.trim()
            ? rpt_date
            : (0, date_fns_1.format)(new Date(), "yyyy-MM-dd");
        console.log("Using rpt_date:", finalDate);
        const query = `SELECT * FROM public.fn_portfolio_valuation(:pan, :rpt_date)`;
        const result = await control_db_1.default.query(query, {
            replacements: {
                pan,
                rpt_date: finalDate,
            },
            type: sequelize_1.QueryTypes.SELECT,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching portfolio data:", error);
        return [];
    }
};
exports.portfolioSearchs = portfolioSearchs;
const getrmList = async () => {
    try {
        const query = ` select r."Name" ,r.email,r.mobile,r."isActive"  from "RMRegistration" r`;
        const results = await control_db_1.default.query(query, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};
exports.getrmList = getrmList;
const getUserTypeBirthdayDtl = async (userTypeId) => {
    console.log("userTypeId - " + userTypeId);
    let query = "";
    let replacements = {};
    console.log("----------------------------------------------------");
    query = `select DISTINCT ir."name",ir.dob,ir.reg_email,ir.reg_mobile from "Users" u 
inner join "InvestorRegistration" ir on ir.user_id =u.id
where u."userTypeId" =:userTypeId`;
    replacements = { userTypeId: userTypeId };
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error(`Error showing details`, error);
        throw error;
    }
};
exports.getUserTypeBirthdayDtl = getUserTypeBirthdayDtl;
const getInvestorPortfolioDtl = async (userTypeId, userId // <-- allow null here
) => {
    console.log("userTypeId - " + userTypeId, "userId - " + userId);
    let query = "";
    let replacements = { userTypeId };
    // Normalize to null for DB query
    replacements.userId = userId ?? null;
    query = `SELECT * FROM fn_get_investor_portfolio(:userTypeId, :userId);`;
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error(`Error showing details`, error);
        throw error;
    }
};
exports.getInvestorPortfolioDtl = getInvestorPortfolioDtl;
const getAcctHoldingPortfolioDtl = async (inv_id) => {
    console.log("inv_id - " + inv_id);
    let query = "";
    let replacements = {};
    console.log("----------------------------------------------------");
    query = `SELECT 
            ir2.pan_no::TEXT AS holder_pan,
            ir2."name"::TEXT AS holder_name
        FROM "InvestorAccountHolding" iah
        INNER JOIN "InvestorRegistration" ir2 
            ON ir2.id = iah.first_investor_id
        WHERE iah.investor_id = :inv_id
          AND iah."CAN_Id" IS NOT NULL`;
    replacements = { inv_id: inv_id };
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error(`Error showing details`, error);
        throw error;
    }
};
exports.getAcctHoldingPortfolioDtl = getAcctHoldingPortfolioDtl;
const fnGetPartnerCurrentStatus = async (mobile_no) => {
    console.log("mobile_no - " + mobile_no);
    const query = `SELECT * FROM fn_get_partner_current_status(:mobile_no);`;
    const replacements = { mobile_no };
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        return results;
    }
    catch (error) {
        console.error(`Error showing details`, error);
        throw error;
    }
};
exports.fnGetPartnerCurrentStatus = fnGetPartnerCurrentStatus;
const getPartnerStatus = async (mobile, userType) => {
    try {
        console.log(`Checking partner status for mobile: ${mobile}, userType: ${userType}`);
        // Find if user already exists
        const existingUser = await init_control_db_1.Users.findOne({
            where: { mobile }, // mobile stored as string in DB
        });
        if (existingUser) {
            return {
                success: false,
                message: "Partner is already created with this mobile number",
                data: { existingUser },
            };
        }
        // No user found, so return success
        return {
            success: true,
            message: "Mobile is available. No partner exists with this number.",
            data: null,
        };
    }
    catch (error) {
        console.error("Error in getPartnerStatus:", error);
        return {
            success: false,
            message: error.message || "Something went wrong",
        };
    }
};
exports.getPartnerStatus = getPartnerStatus;
const getInvestmentLedgerData = async (pan, rpt_type, from_date, to_date) => {
    try {
        console.log("pan -", pan);
        console.log("from_date -", from_date);
        console.log("to_date -", to_date);
        const query = `select * from public.fn_investment_ledger(:pan,:rpt_type,:from_date,:to_date);`;
        const result = await control_db_1.default.query(query, {
            replacements: {
                pan,
                rpt_type: rpt_type,
                from_date: from_date,
                to_date: to_date,
            },
            type: sequelize_1.QueryTypes.SELECT,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching portfolio data:", error);
        return [];
    }
};
exports.getInvestmentLedgerData = getInvestmentLedgerData;
const getTaxationSummaryData = async (pan, rpt_type, from_date, to_date) => {
    try {
        console.log("pan -", pan);
        console.log("from_date -", from_date);
        console.log("to_date -", to_date);
        const query = `select * from public.fn_capital_gain_realized(:pan,:from_date,:to_date,:rpt_type);`;
        const result = await control_db_1.default.query(query, {
            replacements: {
                pan,
                from_date: from_date,
                to_date: to_date,
                rpt_type: rpt_type,
            },
            type: sequelize_1.QueryTypes.SELECT,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching portfolio data:", error);
        return [];
    }
};
exports.getTaxationSummaryData = getTaxationSummaryData;
const getTaxationSummaryData1 = async (pan, date) => {
    try {
        console.log("pan -", pan);
        console.log("date -", date);
        const query = `select * from public.fn_capital_gain_unrealized(:pan,:date);`;
        const result = await control_db_1.default.query(query, {
            replacements: {
                pan,
                date: date,
            },
            type: sequelize_1.QueryTypes.SELECT,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching portfolio data:", error);
        return [];
    }
};
exports.getTaxationSummaryData1 = getTaxationSummaryData1;
const getRmListDtl = async (query) => {
    try {
        console.log("Received query:", JSON.stringify(query));
        const sqlQuery = `
      SELECT 
        r."Name" AS name, 
        r.email, 
        r.mobile,
        '' AS pan,
        'RM' AS rm,
        'true' AS status
      FROM "RMRegistration" r
      INNER JOIN "Users" u ON u.mobile::text = r.mobile
      ;
    `;
        const result = await control_db_1.default.query(sqlQuery, {
            type: sequelize_1.QueryTypes.SELECT,
        });
        return result;
    }
    catch (error) {
        console.error("Error fetching RM data:", error);
        throw error; // Let the router handle logging and response
    }
};
exports.getRmListDtl = getRmListDtl;
// services/userService.ts
const convertInvToPartner = async (userId) => {
    try {
        // Step 1: Fetch investor details
        const sqlQuery = `
      SELECT 
          ir.pan_no,
          ir.name,
          ir.reg_email,
          ir.reg_mobile,
          bad.account_no,
          bad.ifsc
      FROM "InvestorRegistration" ir
      INNER JOIN "BankAccountDetail" bad 
          ON bad.investor_id = ir.id
      WHERE ir.user_id = :userId
      LIMIT 1;
    `;
        const [investor] = await control_db_1.default.query(sqlQuery, {
            replacements: { userId },
            type: sequelize_1.QueryTypes.SELECT,
        });
        if (!investor) {
            return {
                success: false,
                msg: "No investor data found for this user",
                data: null,
            };
        }
        // Step 2: Check if user already exists
        const existingUser = await partner_model_1.UserRegistration.findOne({
            where: { mobile: investor.reg_mobile },
        });
        if (existingUser) {
            return {
                success: false,
                msg: `User with mobile ${investor.reg_mobile} already exists in UserRegistration`,
                data: null,
            };
        }
        // Step 3: Create user registration
        const createdReg = await partner_model_1.UserRegistration.create({
            pan: investor.pan_no,
            adhaarName: investor.name,
            email: investor.reg_email,
            mobile: investor.reg_mobile,
            bankAcNo: investor.account_no,
            bankAcIfsc: investor.ifsc,
            userId: userId,
            userCreatedAt: new Date(),
            userType: 4,
            is_delete: false,
        });
        // Step 4: Create user mapping
        const userMapping = await init_control_db_1.UserMapping.create({
            user_id: userId,
            role_id: 4,
            userType_id: 4,
            ref_id: createdReg.regId,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        return {
            success: true,
            msg: "User Registration created successfully",
            data: { createdReg, userMapping },
        };
    }
    catch (error) {
        error_logger_1.default.write({ type: "convertInvToPartner error :- ", error });
        return {
            success: false,
            msg: error.message || "Something went wrong while creating partner",
            data: null,
        };
    }
};
exports.convertInvToPartner = convertInvToPartner;
//sunil
const getSipCalendar = async (in_role, in_user_id, in_ason_date) => {
    const query = `
    SELECT * FROM public.fn_sip_calander(
      :in_role,
      CAST(:in_user_id AS numeric),
      CAST(:in_ason_date AS date)
    );
  `;
    const replacements = {
        in_role,
        in_user_id,
        in_ason_date,
    };
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("Executed query:", query, replacements);
        return results;
    }
    catch (error) {
        console.error(`Error fetching SIP Calendar:`, error);
        throw error;
    }
};
exports.getSipCalendar = getSipCalendar;
const getAumReport = async (fromDate, toDate, pan) => {
    const query = `
    SELECT * FROM public.fn_aum_report(
      CAST(:fromDate AS date),
      CAST(:toDate AS date),
      :pan
    );
  `;
    const replacements = {
        fromDate,
        toDate,
        pan,
    };
    try {
        const results = await control_db_1.default.query(query, {
            replacements,
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("Executed query:", query, replacements);
        return results;
    }
    catch (error) {
        console.error(`Error fetching AUM Report:`, error);
        throw error;
    }
};
exports.getAumReport = getAumReport;
//ankit
const getUserPanList = async (in_type) => {
    const query = `
    SELECT * FROM fn_user_pan_list(:in_type);
  `;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { in_type },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log("Executed query:", query, { in_type });
        return results;
    }
    catch (error) {
        console.error(`Error fetching User PAN List:`, error);
        throw error;
    }
};
exports.getUserPanList = getUserPanList;
