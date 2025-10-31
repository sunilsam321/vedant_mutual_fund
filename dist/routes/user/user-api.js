"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setPermission = void 0;
exports.permitedMenu = permitedMenu;
const express_1 = __importDefault(require("express"));
const control_db_1 = __importDefault(require("../../db/core/control-db"));
const user_handler_1 = require("./user-handler");
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
let { tokenMiddleWare, generateToken } = proses_jwt_1.default;
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const mailService_1 = require("../../services/mailService");
const password_service_1 = require("../../services/password-service");
const sms_service_1 = require("../../services/sms.service");
const constant_1 = require("../../utils/constant");
const helper_1 = require("../../utils/helper");
const role_handler_1 = require("../role/role-handler");
const fundpicker_handler_1 = require("../scheme/fundpicker-handler");
const otp_detail_model_1 = require("./otp-detail-model");
const user_model_1 = require("./user-model");
const kyc_handler_1 = require("../kyc-flow/kyc-handler");
const investor_handler_1 = require("../investor/investor-handler");
const router = express_1.default.Router();
//login endpoint
router.post("/login", async (req, res) => {
    try {
        const { userName, password, loginOTP, userTypeId } = req.body;
        let user = await (0, user_handler_1.getUserByFindEmailOrMobile)(userName);
        user = JSON.parse(JSON.stringify(user));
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
            let userTypeData = await (0, user_handler_1.getUserMapping)(user.id, req.body.userTypeId);
            // If userTypeId is provided, filter to only that user type
            if (userTypeId) {
                userTypeData = userTypeData.filter((mapping) => mapping.userType_id === userTypeId);
                if (userTypeData.length === 0) {
                    throw (0, proses_response_1.unauthorized)(res, "Invalid user type for this account");
                }
            }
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
            console.log(result, 'testttttttttttttttttttt');
            //token
            const token = generateToken(result);
            console.log(token, 'tokentokentokentokentokentoken');
            let rolesIDS = allUser.map((x) => x?.role_id);
            let menu = await (0, role_handler_1.getAllActiveMenu)();
            //  get the permission list
            const roles = await (0, role_handler_1.getMultipleRoleData)(rolesIDS);
            let permission = mergePermissions(roles);
            // let menuwithPermission = await insertPermission(menu, permission);
            let perMenu = await permitedMenu(menu, permission);
            // Use the selected userTypeId or the first available one
            const selectedUserTypeId = userTypeId ||
                (userTypeData.length > 0
                    ? userTypeData[0].userType_id
                    : user.userTypeId);
            const userType = await (0, user_handler_1.getUserTypeById)(selectedUserTypeId);
            data = {
                token,
                user: user,
                menu: perMenu,
                meta,
                initPath: userType?.init_path,
                // flatMenu: menuwithPermission,
                findFilterData: findFilterData,
            };
        }
        // console.log(data, 'userTypeDatauserTypeDatauserTypeData')
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "login successfully");
        // sendEncryptedResponse(res,  data, "login successfully");
    }
    catch (error) {
        console.log(error, "errorrrrr");
        error_logger_1.default.write({ type: "login error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/investor-login", tokenMiddleWare, async (req, res) => {
    try {
        const { userName, userTypeId } = req.body;
        let user = await (0, user_handler_1.getUserByFindEmailOrMobile)(userName);
        user = JSON.parse(JSON.stringify(user));
        let findFilterData = await (0, fundpicker_handler_1.findAdminFilterForInvester)();
        findFilterData = JSON.parse(JSON.stringify(findFilterData));
        // check weather user exist or not
        if (!user) {
            throw (0, proses_response_1.other)(res, "User not found");
        }
        let data;
        let userTypeData = await (0, user_handler_1.getUserMapping)(user.id, userTypeId);
        // If userTypeId is provided, filter to only that user type
        if (userTypeId) {
            userTypeData = userTypeData.filter((mapping) => mapping.userType_id === userTypeId);
            if (userTypeData.length === 0) {
                throw (0, proses_response_1.other)(res, "Invalid user type for this account");
            }
        }
        let meta = {};
        let allUser = [];
        await Promise.all(userTypeData.map(async (element) => {
            // console.log(element.userTypeID,'elementelementelementelement')
            let type = (0, helper_1.getUserTypeFromID)(element.userType_id);
            let meta1 = await (0, user_handler_1.getRefData)(element.userType_id, element.ref_id);
            meta1 = JSON.parse(JSON.stringify(meta1));
            if (meta1 && meta1.isDelete) {
                throw (0, proses_response_1.other)(res, "This investor is deactivated, so login is not allowed.");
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
        let rolesIDS = allUser.map((x) => x?.role_id);
        let menu = await (0, role_handler_1.getAllActiveMenu)();
        //  get the permission list
        const roles = await (0, role_handler_1.getMultipleRoleData)(rolesIDS);
        let permission = mergePermissions(roles);
        // console.log(menuwithPermission, "menuwithPermissionmenuwithPermission");
        let perMenu = await permitedMenu(menu, permission);
        // Use the selected userTypeId or the first available one
        const selectedUserTypeId = userTypeId ||
            (userTypeData.length > 0
                ? userTypeData[0].userType_id
                : user.userTypeId);
        const userType = await (0, user_handler_1.getUserTypeById)(selectedUserTypeId);
        data = {
            token,
            user: user,
            menu: perMenu,
            meta,
            initPath: userType?.init_path,
            findFilterData: findFilterData,
        };
        // console.log(data, 'userTypeDatauserTypeDatauserTypeData')
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "login successfully");
        // sendEncryptedResponse(res,  data, "login successfully");
    }
    catch (error) {
        console.log(error, "errorrrrr");
        error_logger_1.default.write({ type: "login error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
const insertPermission = (menu, perm) => {
    // filter out only permitted menu in flat menu array for searching
    let keys = Object.keys(perm);
    let tempArr = [];
    for (let item of menu) {
        let grantPerm = keys?.includes(item.id.toString());
        if (grantPerm) {
            tempArr.push({ ...item, permission: perm?.[item.id] });
        }
    }
    return tempArr;
};
const mergePermissions = (rolesData) => {
    let permissions = rolesData.map((x) => {
        let { viewAll, addAll, editAll, deleteAll, disabled, ...valid } = JSON.parse(x.permission);
        return {
            id: x.id,
            permission: valid,
            menuIDs: Object.keys(valid),
        };
    });
    let result = {};
    for (let p of permissions) {
        for (let m of p.menuIDs) {
            let rest = permissions.filter((x) => x.id != p.id);
            result[m] = p.permission[m];
            for (let subp of rest) {
                if (subp.permission[m]) {
                    let compared = compare(subp.permission[m], p.permission[m]);
                    result[m] = compare(result[m], compared);
                }
            }
        }
    }
    return result;
};
const compare = (one, two) => {
    let keys = Object.keys(one);
    let obj = {};
    for (let k of keys) {
        let val = false;
        if (one[k] == true) {
            val = true;
        }
        if (two[k] == true) {
            val = true;
        }
        obj[k] = val;
    }
    return obj;
};
/**
 * to get all menu list with permission
 */
//findAllUser
router.get("/getAllUser", tokenMiddleWare, async (req, res) => {
    try {
        let allUser = await (0, user_handler_1.getAllUser)(req.query);
        allUser = JSON.parse(JSON.stringify(allUser));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allUser, "Got all users");
        // sendEncryptedResponse(res,  allUser, "Got all users");
    }
    catch (error) {
        console.log(error, "errorrrrr");
        error_logger_1.default.write({ type: "getAllUser error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/userByID/:id", tokenMiddleWare, async (req, res) => {
    try {
        let user = await (0, user_handler_1.getUserByid)(req.params.id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "got user by id");
        // sendEncryptedResponse(res,  user, "got user by id");
    }
    catch (error) {
        error_logger_1.default.write({ type: "userByID error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//addUser
router.post("/addUser", tokenMiddleWare, async (req, res) => {
    let t = await control_db_1.default.transaction();
    try {
        let userID;
        if (req.user) {
            userID = req.user.id;
        }
        req.body = { ...req.body, createdBy: userID };
        let userData = await (0, user_handler_1.findUserByEmailOrMobile)(req.body);
        userData = JSON.parse(JSON.stringify(userData));
        if (userData) {
            let findUserMapping = await (0, user_handler_1.getUserMapping)(userData.id, req.body.userTypeId);
            findUserMapping = JSON.parse(JSON.stringify(findUserMapping));
            if (findUserMapping.length > 0) {
                throw (0, proses_response_1.alreadyExist)(res, "User already exists");
            }
        }
        // Create user first
        let refId = null;
        let roleId = null;
        switch (req.body.userTypeId) {
            case constant_1.USER_TYPE.backOffice:
                // Create Back Office Registration record
                const backOfficeData = {
                    Name: req.body.name,
                    email: req.body.email,
                    mobile: req.body.mobile.toString(),
                };
                const backOfficeRegistration = await (0, user_handler_1.createBackOfficeRegistration)(backOfficeData, t);
                refId = backOfficeRegistration.id;
                roleId = constant_1.ROLE.backOffice;
                break;
            case constant_1.USER_TYPE.RM:
                // Create RM Registration record
                const rmData = {
                    Name: req.body.name,
                    email: req.body.email,
                    mobile: req.body.mobile.toString(),
                    ARN: req.body.ARN || null,
                    EUIN: req.body.EUIN || null,
                    created_by: userID,
                    isActive: req.body.isActive,
                };
                const rmRegistration = await (0, user_handler_1.createRMRegistration)(rmData, t);
                refId = rmRegistration.id;
                roleId = constant_1.ROLE.RM;
                break;
            case constant_1.USER_TYPE.superAdmin:
                roleId = constant_1.ROLE.superAdmin;
                break;
            default:
                throw (0, proses_response_1.other)(res, "Invalid User Type");
        }
        if (!userData) {
            userData = await (0, user_handler_1.addUser)(req.body, t);
            userData = JSON.parse(JSON.stringify(userData));
            // throw alreadyExist(res, "Email or Mobile already exists");
        }
        // Create user mapping with ref_id
        const userMapping = {
            user_id: userData.id,
            role_id: roleId,
            userType_id: req.body.userTypeId,
            ref_id: refId,
        };
        console.log(userMapping);
        await (0, user_handler_1.createUserMapping)(userMapping, t);
        await t.commit();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, userData, "New User is added");
    }
    catch (error) {
        console.log(error);
        await t.rollback();
        error_logger_1.default.write({ type: "addUser error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//updateUser
router.put("/updateUser/:id", tokenMiddleWare, async (req, res) => {
    let t = await control_db_1.default.transaction();
    try {
        let userID = req.user.id;
        req.body = { ...req.body, modifiedBy: userID };
        const nameData = await (0, user_handler_1.checkUserData)(req.body, req.params);
        console.log(nameData, "nameData");
        if (nameData) {
            if (nameData.email.toLowerCase() == req.body.email.toLowerCase()) {
                throw (0, proses_response_1.alreadyExist)(res, "Email already exists");
            }
            if (nameData.mobile == req.body.mobile) {
                throw (0, proses_response_1.alreadyExist)(res, "Mobile No. already exists");
            }
        }
        let user = await (0, user_handler_1.updateUser)(req.body, req.params.id);
        // If user type is RM and RM fields are provided, update RM registration
        if (req.body.userTypeId == constant_1.USER_TYPE.RM &&
            (req.body.ARN || req.body.EUIN)) {
            // Get user mapping to find ref_id
            const userMapping = await (0, user_handler_1.getUserMapping)(req.params.id, constant_1.USER_TYPE.RM);
            const rmMapping = userMapping[0]; // Since we're filtering by RM user type, take the first result
            if (rmMapping && rmMapping.ref_id) {
                const rmUpdateData = {
                    modified_by: userID,
                    isActive: req.body.isActive,
                    ARN: req.body.ARN,
                    EUIN: req.body.EUIN,
                };
                await (0, user_handler_1.updateRMRegistration)(rmUpdateData, rmMapping.ref_id, t);
            }
        }
        await t.commit();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "Data updated successfully");
    }
    catch (error) {
        await t.rollback();
        error_logger_1.default.write({ type: "updateUser error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//deleteUser
router.delete("/deleteUser/:id", tokenMiddleWare, async (req, res) => {
    try {
        console.log(req.params, "req.paramsreq.params");
        let findUser = await (0, user_handler_1.getUserByid)(req.params.id);
        findUser = JSON.parse(JSON.stringify(findUser));
        let findRM = await (0, investor_handler_1.findRMRegistrationData)(findUser.email);
        findRM = JSON.parse(JSON.stringify(findRM));
        let findInvestor = await (0, investor_handler_1.findRMInvestorRegistration)(findRM.id);
        let findPartner = await (0, investor_handler_1.findRMPartner)(findRM.id);
        if (findInvestor || findPartner) {
            throw (0, proses_response_1.other)(res, "Cannot delete: User already in use");
        }
        // return
        await (0, investor_handler_1.destroyUserMapping)(findRM.id);
        let updateRM = await (0, investor_handler_1.updateRMRegistrationData)(findUser.email);
        // return
        // let user: any = await deleteUser(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updateRM, "Data Deleted successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "deleteUser error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
const adjustMenu = (data, parent_id) => {
    if (!data)
        return;
    let tempMenu = [];
    data.forEach((ele) => {
        if (ele.parentID == parent_id) {
            let obj;
            if (parent_id == null) {
                obj = {
                    type: "parent",
                    id: ele.id,
                    title: ele.title,
                    icon: ele.icon,
                    link: ele.link,
                    children: adjustMenu(data, ele.id),
                };
            }
            else {
                obj = {
                    type: "child",
                    id: ele.id,
                    title: ele.title,
                    link: ele.link,
                    icon: ele.icon,
                    parentID: parent_id,
                    children: [],
                };
            }
            tempMenu.push(obj);
        }
    });
    return tempMenu;
};
/** role based permited menu */
const getPermission = (singleMenu, permission) => {
    if (!singleMenu.children.length) {
        return [
            permission?.[singleMenu?.id]?.["view"],
            [],
            permission?.[singleMenu?.id],
        ];
    }
    const children = singleMenu.children
        .filter((i) => permission?.[i.id]?.["view"])
        .map((j) => ({ ...j, permission: permission?.[j.id] }));
    return [!!children.length, children, null];
};
/** return the permission based menu */
function permitedMenu(menu, permission) {
    const MENU = adjustMenu(menu, null);
    let tempMenu = [];
    for (let item of MENU) {
        const [flag, children, perm] = getPermission(item, permission);
        if (flag) {
            if (perm) {
                tempMenu.push({
                    ...item,
                    children,
                    permission: perm,
                });
            }
            else {
                tempMenu.push({
                    ...item,
                    children,
                });
            }
        }
    }
    return tempMenu;
}
/**
 *  menu - if menu/submenu hav view permission then it is in sidebar
 */
var setPermission = function (menu, perm) {
    let d = setMenuOfViewPermission(menu, perm, false);
    return d;
    function setMenuOfViewPermission(menu, permission, isChild = false) {
        return menu.filter((item) => {
            const basePerm = {
                view: false,
                add: false,
                edit: false,
                delete: false,
                disabled: false,
            };
            const singlePerm = permission ? permission[item?.id] : basePerm;
            if (item?.children?.length == 0) {
                item.permission = singlePerm;
                return true;
            }
            else if (item?.children?.length > 0) {
                /**if menu have children then recursive call for pemission set in child menu */
                item.children = setMenuOfViewPermission(item.children, perm, true);
                return item.children.length > 0;
            }
            else {
                return false;
            }
        });
    }
};
exports.setPermission = setPermission;
//forgot password
router.post("/forgotPassword", async (req, res) => {
    try {
        const { email } = req.body;
        let user = await (0, user_handler_1.UserData)(req.body);
        if (!user) {
            throw (0, proses_response_1.unauthorized)(res, "Invalid Email");
        }
        const newPWD = (0, password_service_1.generateRandomPassword)();
        //send email - forgot pass
        const mailData = {
            to: email.toLowerCase(),
            subject: "Vedant-New Password",
            html: `<div>
      Your login details for Vedant is given below<br/><br/>
      UserName : ${user.email.toLowerCase()}<br/><br/>
      Password : ${newPWD} <br/><br/>
      Thanks & Regards<br/>Massarreal              
    </div>`,
        };
        (0, mailService_1.sendEmail)(mailData);
        // update newly generated password
        const usr = await user_model_1.Users.update({ password: newPWD }, { where: { email: email.toLowerCase() } });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "New Password Sent via Email");
    }
    catch (error) {
        error_logger_1.default.write({ type: "forgotPassword error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//Update Password
router.post("/changePassword", tokenMiddleWare, async (req, res) => {
    try {
        let { oldPassword, newPassword } = req.body;
        let user = await user_model_1.Users.findOne({
            where: { id: req.user.id },
            attributes: ["email", "id", "password"],
            raw: true,
        });
        if (oldPassword === newPassword) {
            throw (0, proses_response_1.other)(res, "Your old password and new password both are same");
        }
        if (!(0, user_handler_1.checkPassword)(oldPassword, user.password)) {
            throw (0, proses_response_1.other)(res, "Your old Password is wrong");
        }
        let newValue = await (0, user_handler_1.updateUserPassword)(req.body, req.user.id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, newValue, "Your Password has been successfully updated!!");
    }
    catch (error) {
        error_logger_1.default.write({ type: "changePassword error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//  register
router.post("/register-user", async (req, res) => {
    let t = await control_db_1.default.transaction();
    try {
        let body = req.body;
        let getUser = await (0, user_handler_1.findUserByEmailOrMobile)({
            email: body.email.toLowerCase(),
            mobile: body.mobile,
        });
        getUser = JSON.parse(JSON.stringify(getUser));
        let mobileOTP = (0, password_service_1.generateRandomOTP)();
        let emailOTP = (0, password_service_1.generateRandomOTP)();
        let payload = { ...body, emailOTP: emailOTP, mobileOTP: mobileOTP };
        let user;
        if (getUser) {
            const userMapping = await (0, user_handler_1.getUserMapping)(getUser.id, constant_1.USER_TYPE.InvestorRegistration);
            if (userMapping.length > 0) {
                throw (0, proses_response_1.alreadyExist)(res, "This user already exists");
            }
            // if (!getUser.isEmailOTPVerified && !getUser.isMobileOTPVerified) {
            // throw alreadyExist(res, "This user already exists");
            /// update user
            await (0, user_handler_1.updateUser)(payload, getUser.id);
            user = { ...getUser, ...payload };
            //send email
            const mailData = {
                to: body.email.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                Email : ${body.email.toLowerCase()}<br/><br/>
                Email - OTP : ${emailOTP} <br/><br/>
              </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
            let msg = `Register User OTP - ${mobileOTP} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
            await sms_service_1.SmsService.sendSmsUsingNimbus(body.mobile, msg);
            // }
        }
        else {
            // payload = {
            //   ...payload,
            //   roleId: ROLE.investor,
            //   userTypeId: USER_TYPE.InvestorRegistration,
            // };
            // /// add user
            // const nameData: any = await findUserByEmailOrMobile(payload);
            // if (nameData) {
            //   throw alreadyExist(res, "Email or Mobile already exists");
            // }
            user = await (0, user_handler_1.addUser)(payload, t);
            console.log(user, "useruseruseruseruseruseruseruser");
            user = JSON.parse(JSON.stringify(user));
            const otpbody = {
                userId: user.id,
                email: req.body.email,
                mobile: req.body.mobile,
            };
            await otp_detail_model_1.OtpDetail.create(otpbody, { transaction: t });
            //send email
            const mailData = {
                to: body.email.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                      Email : ${body.email.toLowerCase()}<br/><br/>
                      Email - OTP : ${emailOTP} <br/><br/>
                    </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
            let msg = `Register User OTP - ${mobileOTP} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
            await sms_service_1.SmsService.sendSmsUsingNimbus(body.mobile, msg);
        }
        await t.commit();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "New Register successfully Addred!!");
    }
    catch (error) {
        console.log(error, "error");
        await t.rollback();
        error_logger_1.default.write({ type: "register-user error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.put("/register-otp/:id", async (req, res) => {
    let t = await control_db_1.default.transaction();
    try {
        let body = req.body;
        let getUser = await (0, user_handler_1.getUserByEmail)(body.email.toLowerCase());
        if (getUser.emailOTP !== body.emailOTP) {
            throw (0, proses_response_1.other)(res, "Invalid email OTP");
        }
        if (getUser.mobileOTP !== body.mobileOTP) {
            throw (0, proses_response_1.other)(res, "Invalid mobile OTP");
        }
        let payload = {
            ...body,
            isEmailOTPVerified: true,
            isMobileOTPVerified: true,
        };
        let user = await (0, user_handler_1.updateUser)(payload, req.params.id);
        user = JSON.parse(JSON.stringify(user[1][0]));
        const investorPayload = {
            reg_email: user.email,
            reg_mobile: user.mobile,
            user_id: user.id,
        };
        const investor = await (0, kyc_handler_1.addUserInvestorData)(investorPayload, t);
        let userMapping = {
            user_id: user.id,
            role_id: constant_1.ROLE.investor,
            userType_id: constant_1.USER_TYPE.InvestorRegistration,
            ref_id: investor.id,
        };
        await (0, user_handler_1.createUserMapping)(userMapping, t);
        await t.commit();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "Your OTP is verified successfully!!");
    }
    catch (error) {
        await t.rollback();
        error_logger_1.default.write({ type: "register-otp error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/login-otp", async (req, res) => {
    try {
        let body = req.body;
        console.log(body, "body");
        if (!body.userName) {
            throw (0, proses_response_1.other)(res, "User Name can not be empty!");
        }
        let getUser = await (0, user_handler_1.getUserByEmailOrMobile)(body.userName);
        getUser = JSON.parse(JSON.stringify(getUser));
        if (!getUser) {
            throw (0, proses_response_1.unauthorized)(res, "Invalid user");
        }
        let user;
        if (getUser.isEmailOTPVerified && getUser.isMobileOTPVerified) {
            let otp = (0, password_service_1.generateRandomOTP)();
            let payload = { loginOTP: otp };
            let upUser = await (0, user_handler_1.updateUser)(payload, getUser.id);
            user = JSON.parse(JSON.stringify(upUser[1][0]));
            //send email
            const mailData = {
                to: getUser.email.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                  Email : ${getUser.email.toLowerCase()}<br/><br/>
                  OTP : ${otp} <br/><br/>
                </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
            let msg = `Register User OTP - ${otp} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
            await sms_service_1.SmsService.sendSmsUsingNimbus(getUser.mobile, msg);
        }
        else {
            // user = getUser
            // console.log(user, 'useruseruseruseruseruseruseruser')
            let mobileOTP = (0, password_service_1.generateRandomOTP)();
            let emailOTP = (0, password_service_1.generateRandomOTP)();
            let payload = { ...getUser, emailOTP: emailOTP, mobileOTP: mobileOTP };
            await (0, user_handler_1.updateUser)(payload, getUser.id);
            user = payload;
            //send email
            const mailData = {
                to: getUser.email?.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                Email : ${getUser.email.toLowerCase()}<br/><br/>
                Email - OTP : ${emailOTP} <br/><br/>
              </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
            let msg = `Register User OTP - ${mobileOTP} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
            await sms_service_1.SmsService.sendSmsUsingNimbus(getUser.mobile, msg);
        }
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "Your OTP send successfully!!");
    }
    catch (error) {
        console.log(error, "error");
        error_logger_1.default.write({ type: "login-otp error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/resend-otp", async (req, res) => {
    try {
        let body = req.body;
        // let getUser: any = await getUserByEmail(body.email?.toLowerCase());
        let getUser = await (0, user_handler_1.getUserByEmailOrMobile)(body.userName);
        getUser = JSON.parse(JSON.stringify(getUser));
        if (!getUser) {
            throw (0, proses_response_1.unauthorized)(res, "Invalid user");
        }
        let user;
        if (body.isRegister) {
            let mobileOTP = (0, password_service_1.generateRandomOTP)();
            let emailOTP = (0, password_service_1.generateRandomOTP)();
            let payload = { emailOTP: emailOTP, mobileOTP: mobileOTP };
            /// update user
            let upUser = await (0, user_handler_1.updateUser)(payload, getUser.id);
            user = JSON.parse(JSON.stringify(upUser[1][0]));
            //send email
            const mailData = {
                to: getUser.email?.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                Email : ${getUser.email?.toLowerCase()}<br/><br/>
                Email - OTP : ${emailOTP} <br/><br/>
                Mobile - OTP : ${mobileOTP} <br/><br/>
              </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
            let msg = `Register User OTP - ${mobileOTP} is the OTP for your transaction. This is usable once & valid for 30 mins only. Please do not share with anyone. Vedant Asset Thank you`;
            await sms_service_1.SmsService.sendSmsUsingNimbus(getUser.mobile, msg);
        }
        else {
            let otp = (0, password_service_1.generateRandomOTP)();
            let payload = { loginOTP: otp };
            let upUser = await (0, user_handler_1.updateUser)(payload, getUser.id);
            user = JSON.parse(JSON.stringify(upUser[1][0]));
            //send email
            const mailData = {
                to: getUser.email.toLowerCase(),
                subject: "Register User OTP",
                html: `<div>
                  Email : ${getUser.email.toLowerCase()}<br/><br/>
                  OTP : ${otp} <br/><br/>
                </div>`,
            };
            (0, mailService_1.sendEmail)(mailData);
        }
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, user, "Your OTP send successfully!!");
    }
    catch (error) {
        console.log(error, "errrorrrrrrrr");
        error_logger_1.default.write({ type: "resend-otp error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllUserType", tokenMiddleWare, async (req, res) => {
    try {
        let allUserType = await (0, user_handler_1.getAllUserType)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allUserType, "Get all user types");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllUserType error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
// API to check user types for email/mobile
router.post("/check-user-types", async (req, res) => {
    try {
        const { userName } = req.body;
        if (!userName) {
            return (0, proses_response_1.other)(res, "Username (email or mobile) is required");
        }
        const userTypes = await (0, user_handler_1.getUserTypesByEmailOrMobile)(userName);
        const response = {
            userTypesCount: userTypes.length,
            userTypes: userTypes.map((mapping) => ({
                id: mapping.UserType.id,
                userType: mapping.UserType.userType,
                init_path: mapping.UserType.init_path,
                userTypeId: mapping.userType_id,
                roleId: mapping.role_id,
            })),
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "User types retrieved successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "check-user-types error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
// API to get back office users for dropdown
router.get("/getBackOfficeUsers", tokenMiddleWare, async (req, res) => {
    try {
        const backOfficeUsers = await (0, user_handler_1.getBackOfficeUsers)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, backOfficeUsers, "Back office users retrieved successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getBackOfficeUsers error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//code writen by Aditya Gupta
module.exports = router;
