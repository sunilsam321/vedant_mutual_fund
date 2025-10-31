import { QueryTypes, Sequelize } from "sequelize";
const { MakeQuery } = require("../../services/model-service");
import { Op } from "sequelize";
import {
  GoalPlan,
  Role,
  InvestorRegistration,
  UserRiskProfile,
  Users,
  UserMapping,
  RMRegistration,
} from "../../db/core/init-control-db";
import bcrypt from "bcryptjs";
import { UserRegistration } from "../../routes/partner/partner-model";
import {
  sendAadhaarOtp,
  verifyPanLite,
} from "../../routes/partner/cashfree.service";
import { verifyAadhaarOtp } from "../../routes/partner/cashfree.service";
import { verifyPan } from "../../routes/partner/cashfree.service";
import { verifyBank } from "../../routes/partner/cashfree.service";
// import { validateOtpLog } from "../../service/otplog.service"
import { PartnerAdhaarReqDtl } from "../../routes/partner/partner-adhaar-req-model";
import { PartnerAdhaarResDtl } from "../../routes/partner/partner-adhaar-resp-model";
import { PartnerAadhaarOtpReqDtl } from "../../routes/partner/partner-adhaar-otp-req-model";
import { PartnerAadhaarOtpResDtl } from "../../routes/partner/partner-adhaar-otp-resp-model";
import { AadhaarVerification } from "../../routes/partner/partner-adhaar-detail-model";
import { OtpLog } from "../../routes/partner/otplog.model";
import { validateOtpLog } from "../../services/otplog.service";
import db from "../../db/core/control-db";
import { PortfolioQueryBuilder } from "./PortfolioQueryBuilder";
import { InvestmentLedgerListQueryBuilder } from "./InvestmentLedgerListQueryBuilder";
import { folioListQueryBuilder } from "./folioListQueryBuilder";
import { ROLE, USER_TYPE } from "../../utils/constant";
import { APIUploadServerImageService } from "../../services/mfu.service";
import path from "path";
import { BirthdayQueryBuilder } from "./BirthdayQueryBuilder";
import { rmDashboardQueryBuilder } from "./rmDashboardQueryBuilder";
import { sendEmail } from "../../services/email.service2";
import { format } from "date-fns";
import { PartnerInvestorMapping } from "../mapping_role/investor-partner-model";
import { randomBytes } from "crypto";
import ErrorLogger from "../../db/core/logger/error-logger";
import { SmsService } from "../../services/sms.service";

export const tenantUserByEmail$ = (email: string, instance: Sequelize) => {
  return Users.findOne({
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

//function to check password in db
export const checkPassword = (pass: string, hash: string) => {
  return bcrypt.compareSync(pass, hash);
};

//function to check email in db
export const getUserByEmail = (email: string) => {
  return Users.findOne({ where: { email } });
};

export const getOrCreateRegistrationStatus = (mobile: string) => {
  return UserRegistration.findOrCreate({
    where: { mobile },
    defaults: {
      mobile,
    },
  });
};

export const mobileVerification = async (mobile: string, userType: number) => {
  try {


    const otp = "123456";
    let msg: any = `Register User OTP - ${otp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;

    //const composedMsg = `${otp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;

    console.log("userType -", userType);
    console.log("mobile -", mobile);

    // keep mobile as string
    const existingUser = await Users.findOne({
      where: { mobile },  // no Number()
    });

    if (existingUser) {
      return {
        success: false,
        message: "Partner is already created with this mobile number",
      };
    }

    const [userReg, created] = await UserRegistration.findOrCreate({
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
    await SmsService.sendSmsUsingNimbus(mobile, msg);

    return {
      success: true,
      message: created
        ? "Mobile registered and OTP sent successfully"
        : "Mobile updated and OTP sent successfully",
      data: { userReg, created },
    };
  } catch (error: any) {
    console.error("Error in mobileVerification:", error);
    return { success: false, message: error.message || "Something went wrong" };
  }
};


//ujjwal
///new RM dashboard service
export const rmDashboardDetail = async (): Promise<any[]> => {
  const builder = new rmDashboardQueryBuilder();

  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
  });
};

// src/utils/PortfolioQueryBuilder.ts

//OTP verification -
export const mobileOtpVerification = async (
  mobile: string,
  userType: number,
  otp?: string
) => {
  console.log("mobile =", mobile);
  console.log("userType =", userType);

  if (otp) {
    // OTP Verification Flow
    console.log("otp =", otp);

    // 🔎 Find existing user registration
    const userReg = await UserRegistration.findOne({ where: { mobile } });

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
  } else {
    // OTP Generation and SMS Flow
    const generatedOtp = "123456"; // In production, generate a random OTP
    const expiresInMinutes = 10;
    const composedMsg = `${generatedOtp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;

    // Optionally send SMS
    // await SmsService.sendSmsUsingNimbus(mobile, composedMsg);

    // Find existing or create new registration
    const [userReg, created] = await UserRegistration.findOrCreate({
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

//code with save code of req and resp--

export const aadhaarVerification = async (mobile: string, aadhaar: string) => {
  try {
    console.log("mobile -", mobile);
    console.log("aadhaar -", aadhaar);

    // Check for existing registration
    const userReg = await UserRegistration.findOne({ where: { mobile } });
    if (!userReg) {
      throw new Error("Registration Status not found");
    }

    // Log that we're saving the request
    console.log("Saving Aadhaar verification request...");

    await PartnerAdhaarReqDtl.create({
      mobile,
      adhaar: aadhaar,
      createdAt: new Date(),
    });

    // Simulate / call Aadhaar OTP API
    const otp = "123456";
    const expiresInMinutes = 10;

    console.log("Calling sendAadhaarOtp service...");
    const aadhaarResponse = await sendAadhaarOtp(aadhaar);

    console.log("OTP sent to Aadhaar:", aadhaar, "OTP:", otp);

    // Log the response in DB
    console.log("Saving Aadhaar verification response...");
    await PartnerAdhaarResDtl.create({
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
  } catch (err: any) {
    console.log("Aaaadhar error =============", err);
    return err
  }
};

export const aadhaarVerificationWihtoutMobile = async (aadhaar: string) => {
  console.log("aadhaar -", aadhaar);

  // Log that we're saving the request
  console.log("Saving Aadhaar verification request...");

  await PartnerAdhaarReqDtl.create({
    mobile: "0",
    adhaar: aadhaar,
    createdAt: new Date(),
  });

  // Simulate / call Aadhaar OTP API
  const otp = "123456";
  const expiresInMinutes = 10;

  console.log("Calling sendAadhaarOtp service...");
  const aadhaarResponse = await sendAadhaarOtp(aadhaar);

  console.log("OTP sent to Aadhaar:", aadhaar, "OTP:", otp);
  // Return consistent result
  return aadhaarResponse;
};

export const aadhaarOtpVerificationWithOutMobile = async (
  aadhaar: string,
  otp: string,
  ref_id: string
) => {
  console.log("aadhaar -", aadhaar);
  console.log("otp -", otp);
  console.log("ref_id -", ref_id);

  // Save request
  console.log("Saving Aadhaar OTP verification request...");
  await PartnerAadhaarOtpReqDtl.create({
    mobile: "0",
    aadhaar,
    otp,
    refId: ref_id,
    createdAt: new Date(),
  });
  // Verify Aadhaar OTP with external service
  const aadhaarResponse = await verifyAadhaarOtp(otp, ref_id);

  // Optionally log response
  console.log("Aadhaar verification response:", aadhaarResponse);

  console.log("Saving Aadhaar OTP verification response...");
  await PartnerAadhaarOtpResDtl.create({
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

export const aadhaarOtpVerification = async (
  mobile: string,
  aadhaar: string,
  otp: string,
  ref_id: string
) => {
  console.log("mobile -", mobile);
  console.log("aadhaar -", aadhaar);
  console.log("otp -", otp);
  console.log("ref_id -", ref_id);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Save request
  console.log("Saving Aadhaar OTP verification request...");
  await PartnerAadhaarOtpReqDtl.create({
    mobile,
    aadhaar,
    otp,
    refId: ref_id,
    createdAt: new Date(),
  });
  // Verify Aadhaar OTP with external service
  const aadhaarResponse = await verifyAadhaarOtp(otp, ref_id);

  // Optionally log response
  console.log("Aadhaar verification response:", aadhaarResponse);

  console.log("Saving Aadhaar OTP verification response...");
  await PartnerAadhaarOtpResDtl.create({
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

//PAN
export const panVerification = async (
  mobile: string,
  pan: string,
  name: string
) => {
  console.log("mobile -", mobile);
  console.log("pan -", pan);
  console.log("name -", name);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Call PAN verification service
  console.log("Inside the PAN verification service");
  const panResponse = await verifyPan(pan, name);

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

export const panVerificationWithOutMobile = async (
  pan: string,
  name: string
) => {
  console.log("pan -", pan);
  console.log("name -", name);

  // Call PAN verification service
  console.log("Inside the PAN verification service");
  const panResponse = await verifyPan(pan, name);

  // Log verification response
  console.log(`PAN verification response:`, panResponse);

  // Return consistent result
  return [panResponse];
};

export const panVerificationLite = async (
  mobile: string,
  pan: string,
  name: string,
  dob: string
) => {
  console.log("mobile -", mobile);
  console.log("pan -", pan);
  console.log("name -", name);
  console.log("dob -", dob);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  const uniqueId = generateUniqueId(mobile, pan);
  console.log(uniqueId); // Example output: "9812341698765432100"

  // Call PAN verification service

  console.log("Inside the PAN verification service");
  const panResponse = await verifyPanLite(uniqueId, pan, name, dob);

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

export const panVerificationLiteWithOutMobile = async (
  pan: string,
  name: string,
  dob: string
) => {
  console.log("pan -", pan);
  console.log("name -", name);
  console.log("dob -", dob);

  const mobile = "7555";

  const uniqueId = generateUniqueId(mobile, pan);
  console.log(uniqueId); // Example output: "9812341698765432100"

  // Call PAN verification service

  console.log("Inside the PAN verification service");
  const panResponse = await verifyPanLite(uniqueId, pan, name, dob);

  // Log verification response
  console.log(`PAN verification response:`, panResponse);

  // Return consistent result
  return panResponse;
};

export const bankAccountNoVerification = async (
  mobile: string,
  bankAcNo: string,
  bankAcIfsc: string,
  bankAcNameInBank: string
) => {
  console.log("mobile -", mobile);
  console.log("bankAcNo -", bankAcNo);
  console.log("bankAcIfsc -", bankAcIfsc);
  console.log("bankAcNameInBank -", bankAcNameInBank);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Call Bank verification service
  console.log("Inside the Bank verification service");
  const bankVerificationResponse = await verifyBank(
    bankAcNo,
    bankAcIfsc,
    bankAcNameInBank,
    mobile
  );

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

export const bankAccountNoVerificationWithoutMobile = async (
  mobile: string,
  bankAcNo: string,
  bankAcIfsc: string,
  bankAcNameInBank: string
) => {
  console.log("mobile -", mobile);
  console.log("bankAcNo -", bankAcNo);
  console.log("bankAcIfsc -", bankAcIfsc);
  console.log("bankAcNameInBank -", bankAcNameInBank);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Call Bank verification service
  console.log("Inside the Bank verification service");
  const bankVerificationResponse = await verifyBank(
    bankAcNo,
    bankAcIfsc,
    bankAcNameInBank,
    mobile
  );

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

//nismUpload
export const nismUpload = async (
  mobile: string,
  nismDoc: string,
  arn_no: string,
  euin_no: string
) => {
  console.log("mobile -", mobile);
  console.log("nismDoc -", nismDoc);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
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

//Update Nominee-
export const updateNominee = async (
  mobile: string,
  nomineeName: string,
  nomineeRelation: number,
  nomineeType: number,
  nomineeDob: string,
  nomineePan: string
) => {
  console.log("mobile -", mobile);
  console.log("nomineeName -", nomineeName);
  console.log("nomineeRelation -", nomineeRelation);
  console.log("nomineeType -", nomineeType);
  console.log("nomineeDob -", nomineeDob);
  console.log("nomineePan -", nomineePan);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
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

export const emailOtpVerification = async (
  mobile: string,
  email: string,
  otp: string
) => {
  console.log("mobile -", mobile);
  console.log("email -", email);
  console.log("otp -", otp);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Log action
  console.log("Inside the email OTP verification service");

  const userId = await getUserIdByMobile(mobile);

  console.log("userId-" + userId);
  // Validate OTP
  await validateOtpLog({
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

//complete registration-
export const completeRegistration = async (
  mobile: string,
  password: string
) => {
  console.log("mobile -", mobile);
  console.log("password -", password);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  // Log action
  console.log("Inside the complete registration service");

  // Check if user already exists
  const existingUser = await UserRegistration.findOne({ where: { mobile } });
  if (existingUser) {
    throw new Error("User already exists");
  }

  // Determine user role
  let userRole = "";
  if (userReg.userType === 1) {
    userRole = "partner";
  } else if (userReg.userType === 2) {
    userRole = "investor";
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create User
  const user = await UserRegistration.create({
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

export const saveContinueAdhaarDetails = async (
  name: string,
  adhaar: string,
  mobile: string,
  address: string,
  dob: string
) => {
  console.log("name -", name);
  console.log("adhaar -", adhaar);
  console.log("mobile -", mobile);
  console.log("address -", address);
  console.log("dob -", dob);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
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



//User created-

export const userCreated = async (
  // name: string,
  email: string,
  mobile: string
) => {
  console.log("mobile -", mobile);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  const name = userReg.adhaarName;
  console.log("Picked Aadhaar Name:", name);

  // Log action
  console.log("Inside the Aadhaar details saving service");

  const mobile_num = parseInt(mobile, 10);
  let newUser = await Users.findOne({
    where: {
      [Op.or]: [{ email: email }, { mobile: mobile_num }],
    },
  });
  if (newUser) {
    newUser = JSON.parse(JSON.stringify(newUser));
  }


  const plainassword = randomBytes(6).toString("base64");

  if (!newUser) {
    newUser = await Users.create({
      name,
      email,
      mobile: mobile_num,
      password: plainassword,
      isActive: true,
      isPartner: true,
      roleId: ROLE.partner,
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

  await UserMapping.create({
    user_id: newUser.id,
    role_id: ROLE.partner,
    userType_id: USER_TYPE.partner,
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
  await sendEmail(email, "Customer", "Your Account Password", htmlContent);

  // Return updated user
  return userReg;
};

// Helper function to generate unique ID
const generateUniqueId = (mobile: string, pan: string): string => {
  // Get first 2 digits of mobile
  const mobileDigits = String(mobile).substring(0, 2);

  // Get last 4 digits of PAN (remove spaces and make uppercase)
  const cleanedPan = String(pan).replace(/\s+/g, "").toUpperCase();
  const panDigits = cleanedPan.substring(cleanedPan.length - 4);

  // Generate a unique number (timestamp + random 4 digits)
  const uniqueNumber = Date.now() + Math.floor(Math.random() * 10000);

  return `${mobileDigits}${panDigits}${uniqueNumber}`;
};

export const dashboard = async (mobile: string) => {
  console.log("mobile -", mobile);

  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  const totalCount = await Users.count();
  const aumSum = await GoalPlan.sum("target_amt");
  const activeCount = await Users.count({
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

export const saveEmailLog = async (
  mobile: string,
  email: string,
  otp: string
) => {
  console.log("mobile -", mobile);
  console.log("email -", email);
  console.log("otp -", otp);

  // Check for existing registration
  const userReg = await UserRegistration.findOne({ where: { mobile } });
  if (!userReg) {
    throw new Error("Registration Status not found");
  }

  console.log("Inside the email verification service");

  const userId = await getUserIdByMobile(mobile);

  try {
    const newOtpLog = await OtpLog.create({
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
    const check = await OtpLog.findByPk(newOtpLog.otpId);
    if (!check) {
      console.error("Row NOT in DB immediately after create!");
    } else {
      console.log("Freshly loaded from DB:", check.toJSON());
    }
  } catch (error) {
    console.error(`Error saving OTP log:`, error);
    throw error;
  }

  try {
    await userReg.update({
      email,
      aadhaarVerified: 0,
    });
    console.log(`User record updated with new email for mobile: ${mobile}`);
  } catch (error) {
    console.error(` Error updating user record:`, error);
    throw error;
  }

  return 1;
};

export async function getUserIdByMobile(mobile: string): Promise<number> {
  const userReg = await UserRegistration.findOne({
    where: { mobile },
    attributes: ["regId"],
  });

  if (!userReg) {
    throw new Error(`User not found for mobile ${mobile}`);
  }

  return userReg.regId;
}

export const portfolioDetail = async (filters: {
  pan_no?: string;
}): Promise<any[]> => {
  const builder = new PortfolioQueryBuilder(filters.pan_no);

  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
    replacements: { pan_no: filters.pan_no },
  });
};

//new service for RM Dashboard
/*export const rmDashboardDetail = async (): Promise<any[]> => {
  const builder = new rmDashboardQueryBuilder();

  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
  });
};*/

//new service class for birthday
export const BirthdaySearch = async (): Promise<any[]> => {
  const builder = new BirthdayQueryBuilder();
  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
  });
};

export const portfolioDetails = async (
  loginId: string,
  rmId: string,
  userTypeid?: string
): Promise<any[]> => {
  console.log("loginId - " + loginId);
  console.log("rmId - " + rmId);
  console.log("userTypeid - " + userTypeid);
  let query = "";
  let replacements: any = {};

  if (
    (loginId === "0" || !loginId) &&
    (rmId === "0" || !rmId) &&
    (userTypeid === "1" || !userTypeid)
  ) {
    console.log("query");
    query = `SELECT * FROM fn_get_client_dtl_user(null,null,2)`;
    console.log("query");
  } else if (loginId && loginId !== "0" && (!rmId || rmId === "0")) {
    query = `SELECT * FROM fn_get_client_dtl_user(:partnerId, null,null)`;
    replacements = { partnerId: loginId };
  } else if (rmId && rmId !== "0" && (!loginId || loginId === "0")) {
    query = `SELECT * FROM fn_get_client_dtl_user(null, :rmId,null)`;
    replacements = { rmId };
  } else {
    query = `SELECT * FROM fn_get_client_dtl_user(:partnerId, :rmId, null)`;
    replacements = { partnerId: loginId, rmId };
  }

  try {
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    return results as any[];
  } catch (error) {
    console.error(`Error showing details`, error);
    throw error;
  }
};

export const getDataByFolioAndScheme = async (
  foliochk: string,
  sch_name: string
): Promise<any[]> => {
  const query = `SELECT * FROM cam_investor_details_wbr9 WHERE foliochk = :foliochk AND sch_name = :sch_name `;
  try {
    const results = await db.query(query, {
      type: QueryTypes.SELECT,
      replacements: { foliochk, sch_name },
    });
    return results as any[];
  } catch (error) {
    console.error(`Error fetching all data by pan and scheme:`, error);
    throw error;
  }
};

export const getUserBasicDetails = async (id: string): Promise<any[]> => {
  const query = `select ubd.id as investor_id,ubd."name",ubd.pan_no  from "UserBasicDetail" ubd where ubd.user_id = :id `;

  try {
    const results = await db.query(query, {
      replacements: { id: id.trim().toUpperCase() },
      type: QueryTypes.SELECT,
    });
    console.log("query-" + query);
    return results as any[];
  } catch (error) {
    console.error(`Error searching by ID ${id}:`, error);

    throw error; // this ensures function always throws or returns
  }
};

////new
export const portfolioDetailList = async (filters: {
  pan_no?: number;
}): Promise<any[]> => {
  let whereClause = "WHERE 1=1";
  const replacements: any = {};

  if (filters.pan_no) {
    whereClause += " AND pan_no = :pan_no";
    replacements.pan_no = filters.pan_no;
  }

  console.log("pan-" + whereClause);
  try {
    const builder = new folioListQueryBuilder(whereClause);

    return await db.query(builder.getQuery(), {
      type: QueryTypes.SELECT,
      replacements: { pan_no: filters.pan_no },
    });
  } catch (error) {
    console.error(`Error fetching portfolio data by filters:`, error);
    throw error;
  }
};

//ankit
export const portfolioDetailListAll = async (): Promise<any[]> => {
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
      db.query(camQuery, { type: QueryTypes.SELECT }),
      db.query(kafinQuery, { type: QueryTypes.SELECT }),
    ]);

    // Combine results from both tables
    const combinedResults = [...camResults, ...kafinResults];
    return combinedResults;
  } catch (error) {
    console.error("Error fetching all portfolio data:", error);
    throw error;
  }
};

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

export const investmentGetFolioDtl = async (filters: {
  pan?: string;
}): Promise<any[]> => {
  console.log("pan---" + filters.pan);
  const builder = new InvestmentLedgerListQueryBuilder(filters.pan);

  // Get the query
  const query = builder.getQuery();

  console.log("Executing SQL Query:", query);
  console.log("Replacements:", { pan_no: filters.pan });

  return await db.query(builder.getQuery(), {
    type: QueryTypes.SELECT,
    replacements: { pan_no: filters.pan },
  });
};

export const getAdminCount = async (): Promise<any[]> => {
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
    const results = await db.query(query, {
      type: QueryTypes.SELECT,
    });
    return results;
  } catch (error) {
    console.error("Error fetching admin counts:", error);
    throw error;
  }
};


export const getRmCount = async (rm_id: string): Promise<any[]> => {
  console.log("rm_id-" + rm_id);

  const query = `select count(*) as total_investor,'-1' as total_aum,'-1' as total_transaction
   from "InvestorRegistration" ir where ir.rm_id =:rm_id ; `;

  try {
    const results = await db.query(query, {
      replacements: { rm_id: rm_id },
      type: QueryTypes.SELECT,
    });
    console.log("query-" + query);
    return results as any[];
  } catch (error) {
    console.error(`Error searching by ID ${rm_id}:`, error);

    throw error;
  }
};


export const partnerCount = async (partnerId: string): Promise<any[]> => {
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
    const results = await db.query(query, {
      replacements: { partnerId: partnerId },
      type: QueryTypes.SELECT,
    });
    console.log("query-" + query);
    return results as any[];
  } catch (error) {
    console.error(`Error searching by ID ${partnerId}:`, error);

    throw error; // this ensures function always throws or returns
  }
};

export const partnerList = async (): Promise<any[]> => {
  try {
    const query = `select * from "Users" where "isPartner" is true`;

    const results = await db.query(query, {
      type: QueryTypes.SELECT,
    });

    return results;
  } catch (error) {
    console.error("Error fetching all portfolio data:", error);
    throw error;
  }
};

//code of image upload can

interface CanImageUploadDtl {
  can_number: string;
  cancelled_cheque: string;
}

//rmList --
interface RmListDtl {
  Name: string;
  mobile: string;
  email: string;
  isActive: string;
}

export const getCanRegisDtl = async (): Promise<CanImageUploadDtl[]> => {
  try {
    const query = `select crr.can_number,bad.cancelled_cheque,ir."name",ir.reg_mobile,ir.reg_email from "InvestorRegistration" ir
inner join can_register_response crr on crr.pan_no =ir.pan_no
inner join "BankAccountDetail" bad on bad.investor_id = ir.id
where ir.pan_no ='ADAPA1017B' `;

    const results = await db.query<CanImageUploadDtl>(query, {
      type: QueryTypes.SELECT,
    });

    return results;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};

export const getCanImageUploadDtl = async (): Promise<CanImageUploadDtl[]> => {
  try {
    const query = `select crr.can_number, bad.cancelled_cheque from "InvestorRegistration" ir
    inner join can_register_response crr on crr.pan_no = ir.pan_no
    inner join "BankAccountDetail" bad on bad.investor_id = ir.id
    where ir.pan_no = 'ADAPA1017B'`;

    const results = await db.query<CanImageUploadDtl>(query, {
      type: QueryTypes.SELECT,
    });

    if (results.length === 0) {
      console.log("No results found");
      return results;
    }

    // Get values from first result
    const { can_number, cancelled_cheque } = results[0];

    console.log("Cancelled Cheque:", cancelled_cheque);
    console.log("CAN Number:", can_number);

    const filepath = path.join(__dirname, "..", "..", "..", "src");
    const imagePath = path.join(
      filepath,
      "public",
      "chequeDoc",
      cancelled_cheque
    );

    console.log("Directory Name :=", imagePath);
    console.log("Uploading file:", imagePath);

    const result = await APIUploadServerImageService({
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
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};

export const getAllPartnerList = (query: any) => {

  const { limit, offset, modelOption, orderBy, attributes, forExcel } =
    MakeQuery({
      query: query,
      Model: UserRegistration,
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
      const stepFromIndex = modelOption.findIndex((item: any) => {
        return "adhaarName" in item;
      });

      if (stepFromIndex > -1) {
        modelOption.splice(stepFromIndex, 1);
      }

      modelOption.push({
        adhaar_name: { [Op.like]: `%${customFilter.adhaarName}%` },
      });
    }
  }
  if (query.filters && customFilter.is_delete == true) {
    modelOption.push({ is_delete: true });
  } else {
    modelOption.push({ is_delete: false });
  }
  let includeOption: any = [
    {
      model: RMRegistration,
      attributes: ["id", "Name"],
    },
  ];

  if (forExcel) {
    return UserRegistration.findAll({
      where: modelOption,
      attributes,
      include: includeOption,
      order: [["regId", "DESC"]],
      raw: true,
    });
  } else {
    return UserRegistration.findAndCountAll({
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

export const updatePartner = (body: any, params: any) => {
  return UserRegistration.update(body, {
    where: { regId: params.id },
  });
};

export const getAumRecordDtl = async (pan: string): Promise<any[]> => {
  console.log("pan-" + pan);

  const query = `SELECT * FROM get_investor_details(:pan);`;

  try {
    const results = await db.query(query, {
      replacements: { pan: pan },
      type: QueryTypes.SELECT,
    });
    console.log("query-" + query);
    return results as any[];
  } catch (error) {
    console.error(`Error searching by ID ${pan}:`, error);

    throw error; // this ensures function always throws or returns
  }
};

export const portfolioSearchs = async (pan: string, rpt_date?: string) => {
  try {
    console.log("pan -", pan);

    // Decide the date to use
    const finalDate = rpt_date?.trim()
      ? rpt_date
      : format(new Date(), "yyyy-MM-dd");

    console.log("Using rpt_date:", finalDate);

    const query = `SELECT * FROM public.fn_portfolio_valuation(:pan, :rpt_date)`;

    const result = await db.query(query, {
      replacements: {
        pan,
        rpt_date: finalDate,
      },
      type: QueryTypes.SELECT,
    });

    return result;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return [];
  }
};

export const getrmList = async (): Promise<RmListDtl[]> => {
  try {
    const query = ` select r."Name" ,r.email,r.mobile,r."isActive"  from "RMRegistration" r`;

    const results = await db.query<RmListDtl>(query, {
      type: QueryTypes.SELECT,
    });

    return results;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};

export const getUserTypeBirthdayDtl = async (
  userTypeId: string
): Promise<any[]> => {
  console.log("userTypeId - " + userTypeId);

  let query = "";
  let replacements: any = {};
  console.log("----------------------------------------------------");
  query = `select DISTINCT ir."name",ir.dob,ir.reg_email,ir.reg_mobile from "Users" u 
inner join "InvestorRegistration" ir on ir.user_id =u.id
where u."userTypeId" =:userTypeId`;
  replacements = { userTypeId: userTypeId };

  try {
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    return results as any[];
  } catch (error) {
    console.error(`Error showing details`, error);
    throw error;
  }
};
export const getInvestorPortfolioDtl = async (
  userTypeId: string,
  userId: string | null // <-- allow null here
): Promise<any[]> => {
  console.log("userTypeId - " + userTypeId, "userId - " + userId);

  let query = "";
  let replacements: any = { userTypeId };

  // Normalize to null for DB query
  replacements.userId = userId ?? null;

  query = `SELECT * FROM fn_get_investor_portfolio(:userTypeId, :userId);`;

  try {
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    return results as any[];
  } catch (error) {
    console.error(`Error showing details`, error);
    throw error;
  }
};

export const getAcctHoldingPortfolioDtl = async (
  inv_id: string
): Promise<any[]> => {
  console.log("inv_id - " + inv_id);

  let query = "";
  let replacements: any = {};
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
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    return results as any[];
  } catch (error) {
    console.error(`Error showing details`, error);
    throw error;
  }
};

export const fnGetPartnerCurrentStatus = async (
  mobile_no: string
): Promise<any[]> => {
  console.log("mobile_no - " + mobile_no);

  const query = `SELECT * FROM fn_get_partner_current_status(:mobile_no);`;
  const replacements = { mobile_no };

  try {
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    return results as any[];
  } catch (error) {
    console.error(`Error showing details`, error);
    throw error;
  }
};

export const getPartnerStatus = async (mobile: string, userType: number) => {
  try {
    console.log(
      `Checking partner status for mobile: ${mobile}, userType: ${userType}`
    );

    // Find if user already exists
    const existingUser = await Users.findOne({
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
  } catch (error: any) {
    console.error("Error in getPartnerStatus:", error);
    return {
      success: false,
      message: error.message || "Something went wrong",
    };
  }
};

export const getInvestmentLedgerData = async (
  pan: string,
  rpt_type: string,
  from_date: string,
  to_date: string
) => {
  try {
    console.log("pan -", pan);
    console.log("from_date -", from_date);
    console.log("to_date -", to_date);

    const query = `select * from public.fn_investment_ledger(:pan,:rpt_type,:from_date,:to_date);`;

    const result = await db.query(query, {
      replacements: {
        pan,
        rpt_type: rpt_type,
        from_date: from_date,
        to_date: to_date,
      },
      type: QueryTypes.SELECT,
    });

    return result;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return [];
  }
};

export const getTaxationSummaryData = async (pan: string, rpt_type: string, from_date: string, to_date: string) => {
  try {
    console.log("pan -", pan);
    console.log("from_date -", from_date);
    console.log("to_date -", to_date);



    const query = `select * from public.fn_capital_gain_realized(:pan,:from_date,:to_date,:rpt_type);`;

    const result = await db.query(query, {
      replacements: {
        pan,
        from_date: from_date,
        to_date: to_date,
        rpt_type: rpt_type,
      },
      type: QueryTypes.SELECT,
    });

    return result;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return [];
  }
};
// export const getRmListDtl = async (query: any) => {
//   try {
//     console.log("Received query:", JSON.stringify(query));

//     // If you want, you can add dynamic filters from query
//     //const limit = query.limit || 3;

//     const sqlQuery = `
//       SELECT 
//         r."Name" AS name, 
//         r.email, 
//         r.mobile,
//         '' AS pan,
//         'RM' AS rm,
//         'true' AS status
//       FROM "RMRegistration" r

//       ;
//     `;

//     const result = await db.query(sqlQuery, {
//       type: QueryTypes.SELECT,
//       //replacements: { limit },
//     });

//     return result;
//   } catch (error) {
//     console.error("Error fetching RM data:", error);
//     throw error; // Let the router handle logging and response
//   }
// };

interface InvestorResult {
  pan_no: string;
  name: string;
  reg_email: string;
  reg_mobile: string;
  account_no: string;
  ifsc: string;
}


export const getTaxationSummaryData1 = async (pan: string, date: string) => {
  try {
    console.log("pan -", pan);
    console.log("date -", date);




    const query = `select * from public.fn_capital_gain_unrealized(:pan,:date);`;

    const result = await db.query(query, {
      replacements: {
        pan,
        date: date,

      },
      type: QueryTypes.SELECT,
    });

    return result;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return [];
  }
};


export const getRmListDtl = async (query: any) => {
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

    const result = await db.query(sqlQuery, {
      type: QueryTypes.SELECT,

    });

    return result;
  } catch (error) {
    console.error("Error fetching RM data:", error);
    throw error; // Let the router handle logging and response
  }
};


interface InvestorResult {
  pan_no: string;
  name: string;
  reg_email: string;
  reg_mobile: string;
  account_no: string;
  ifsc: string;
}

// services/userService.ts
export const convertInvToPartner = async (userId: number) => {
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

    const [investor] = await db.query<InvestorResult>(sqlQuery, {
      replacements: { userId },
      type: QueryTypes.SELECT,
    });


    if (!investor) {
      return {
        success: false,
        msg: "No investor data found for this user",
        data: null,
      };
    }

    // Step 2: Check if user already exists
    const existingUser = await UserRegistration.findOne({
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
    const createdReg = await UserRegistration.create({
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
    const userMapping = await UserMapping.create({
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
  } catch (error: any) {
    ErrorLogger.write({ type: "convertInvToPartner error :- ", error });
    return {
      success: false,
      msg: error.message || "Something went wrong while creating partner",
      data: null,
    };
  }
};


//sunil
export const getSipCalendar = async (
  in_role: string,
  in_user_id: string,
  in_ason_date: string
): Promise<any[]> => {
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
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    console.log("Executed query:", query, replacements);

    return results as any[];
  } catch (error) {
    console.error(`Error fetching SIP Calendar:`, error);
    throw error;
  }
};

export const getAumReport = async (
  fromDate: string,
  toDate: string,
  pan: string | null
): Promise<any[]> => {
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
    const results = await db.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    console.log("Executed query:", query, replacements);

    return results as any[];
  } catch (error) {
    console.error(`Error fetching AUM Report:`, error);
    throw error;
  }
};


//ankit
export const getUserPanList = async (in_type: string): Promise<any[]> => {
  const query = `
    SELECT * FROM fn_user_pan_list(:in_type);
  `;

  try {
    const results = await db.query(query, {
      replacements: { in_type },
      type: QueryTypes.SELECT,
    });

    console.log("Executed query:", query, { in_type });

    return results as any[];
  } catch (error) {
    console.error(`Error fetching User PAN List:`, error);
    throw error;
  }
};
