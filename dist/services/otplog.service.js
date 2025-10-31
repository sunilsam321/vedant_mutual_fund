"use strict";
// import {OtpLog} from "../../routes/partner/otplog.model";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveOtpLog = saveOtpLog;
exports.validateOtpLog = validateOtpLog;
const otplog_model_1 = require("../routes/partner/otplog.model");
async function saveOtpLog({ userId, mobile, email, otp, purpose, expiresInMinutes, }) {
    const expiresAt = new Date(Date.now() + expiresInMinutes * 60 * 1000);
    const otpLog = await otplog_model_1.OtpLog.create({
        userId,
        mobile,
        email: email || null,
        otp,
        purpose,
        expiresAt,
        verifiedAt: null,
        attempts: 0,
        isUsed: 0,
        status: 1, // 1 = active
    });
    return otpLog;
}
async function validateOtpLog({ userId, mobile, otp, purpose, }) {
    const otpLog = await otplog_model_1.OtpLog.findOne({
        where: {
            userId,
            mobile,
            otp,
            purpose,
            isUsed: 0,
            status: 1,
        },
        order: [['createdAt', 'DESC']],
    });
    if (!otpLog) {
        throw new Error('Invalid or expired OTP');
    }
    const now = new Date();
    if (now > otpLog.expiresAt) {
        otpLog.status = 0;
        await otpLog.save();
        throw new Error('OTP has expired');
    }
    otpLog.isUsed = 1;
    otpLog.status = 2; // 2 = verified
    otpLog.verifiedAt = now;
    await otpLog.save();
    return true;
}
