"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const user_handler_1 = require("../user/user-handler");
const fundpicker_handler_1 = require("../scheme/fundpicker-handler");
const constant_1 = require("../../utils/constant");
const helper_1 = require("../../utils/helper");
let { tokenMiddleWare, generateToken } = proses_jwt_1.default;
const router = express_1.default.Router();
//login endpoint
router.post("/app-login", async (req, res) => {
    try {
        const { userName, password, fcmToken, deviceId, loginOTP } = req.body;
        let user = await (0, user_handler_1.getUserByFindEmailOrMobile)(userName);
        // user = JSON.parse(JSON.stringify(user));
        let findFilterData = await (0, fundpicker_handler_1.findAdminFilterForInvester)();
        findFilterData = JSON.parse(JSON.stringify(findFilterData));
        // check weather user exist or not
        if (!user) {
            throw (0, proses_response_1.unauthorized)(res, "Invalid credentials");
        }
        let data;
        if (!user.isEmailOTPVerified && !user.isMobileOTPVerified) {
            data = {
                user: user,
            };
        }
        else {
            // compare pwd
            if (password && !loginOTP) {
                if (!(0, user_handler_1.checkPassword)(password, user.password)) {
                    throw (0, proses_response_1.unauthorized)(res, "Invalid Credentials");
                }
            }
            if (loginOTP) {
                if (user.loginOTP !== loginOTP) {
                    throw (0, proses_response_1.other)(res, "Invalid OTP");
                }
            }
            let userTypeData = await (0, user_handler_1.getUserMapping)(user.id, constant_1.USER_TYPE.InvestorRegistration);
            console.log(userTypeData, "userTypeDatauserTypeDatauserTypeData");
            let meta = {};
            let allUser = [];
            await Promise.all(userTypeData.map(async (element) => {
                // console.log(element.userTypeID,'elementelementelementelement')
                let type = (0, helper_1.getUserTypeFromID)(element.userType_id);
                let meta1 = await (0, user_handler_1.getRefData)(element.userType_id, element.ref_id);
                meta1 = JSON.parse(JSON.stringify(meta1));
                if (meta1 && meta1.isDelete) {
                    throw (0, proses_response_1.unauthorized)(res, "This investor is deactivated, so login is not allowed.");
                }
                // console.log(meta1, 'type')
                if (meta1 == null) {
                    meta1 = {
                        userType_id: element.userType_id,
                        ref_id: element.ref_id,
                        role_id: element.role_id,
                        user_id: element.user_id,
                    };
                    meta[type] = meta1;
                    allUser.push(meta1);
                }
                else {
                    meta1.userType_id = element.userType_id;
                    meta1.ref_id = element.ref_id;
                    meta1.role_id = element.role_id;
                    meta1.user_id = element.user_id;
                }
                meta[type] = meta1;
                allUser.push(meta1);
            }));
            const result = {
                id: user.id,
                email: user.email.toLowerCase(),
                mobile: user.mobile,
                roleId: user.roleId,
                userTypeData: meta,
            };
            //token
            const token = generateToken(result);
            const { password: p, ...plainUser } = user?.get({ plain: true });
            let obj = {
                fcmToken: fcmToken,
                deviceId: deviceId,
            };
            await (0, user_handler_1.updateUser)(obj, user?.id); //update fcmToken
            data = {
                token,
                user: user,
                meta,
                findFilterData: findFilterData,
            };
        }
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "login successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "login error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;
