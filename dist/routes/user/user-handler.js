"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBackOfficeUsers = exports.getRefData = exports.updateRMRegistration = exports.createBackOfficeRegistration = exports.createRMRegistration = exports.getUserTypesByEmailOrMobile = exports.getUserTypeById = exports.getAllUserType = exports.getUserByMobile = exports.updateUserPassword = exports.UserData = exports.checkUserData = exports.deleteUser = exports.updateUser = exports.createUserMapping = exports.addUser = exports.getAllUser = exports.getUserMapping = exports.getUserByid = exports.getUserByFindEmailOrMobile = exports.getUserByFindEmail = exports.findUserByEmailOrMobile = exports.getUserByEmailOrMobile = exports.getUserByEmail = exports.checkPassword = exports.tenantUserByEmail$ = void 0;
const { MakeQuery } = require("../../services/model-service");
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const constant_1 = require("../../utils/constant");
// import { userTypesModels, userTypesTS } from "../../utils/userTypes";
// import { GLOBAL_CONSTANTS } from "../../utils/constants";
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
//function to check email in db
const getUserByEmailOrMobile = (value) => {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return init_control_db_1.Users.findOne({
        where: isEmail ? { email: value } : { mobile: value },
    });
};
exports.getUserByEmailOrMobile = getUserByEmailOrMobile;
const findUserByEmailOrMobile = (value) => {
    return init_control_db_1.Users.findOne({
        where: {
            [sequelize_1.Op.or]: [{ email: value.email }, { mobile: value.mobile }],
        },
    });
};
exports.findUserByEmailOrMobile = findUserByEmailOrMobile;
//function to check email in db
const getUserByFindEmail = (email) => {
    return init_control_db_1.Users.findOne({
        where: { email },
        include: [
            {
                model: init_control_db_1.InvestorRegistration,
            },
            { model: init_control_db_1.UserRiskProfile, required: false },
        ],
        // raw: true,
    });
};
exports.getUserByFindEmail = getUserByFindEmail;
//function to check email in db
const getUserByFindEmailOrMobile = (value) => {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return init_control_db_1.Users.findOne({
        where: isEmail ? { email: value } : { mobile: value },
        include: [{ model: init_control_db_1.UserRiskProfile, required: false }],
        // raw: true,
    });
};
exports.getUserByFindEmailOrMobile = getUserByFindEmailOrMobile;
//function a get user by id
const getUserByid = (id) => {
    return init_control_db_1.Users.findOne({
        where: { id },
        raw: true,
    });
};
exports.getUserByid = getUserByid;
const getUserMapping = (id, userType_id) => {
    return init_control_db_1.UserMapping.findAll({
        where: { user_id: id, userType_id: userType_id },
        raw: true,
    });
};
exports.getUserMapping = getUserMapping;
//for get user filter
const getAllUser = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.Users,
    });
    let modalParam = {};
    let include = [
        {
            model: init_control_db_1.UserMapping,
            where: {
                userType_id: {
                    [sequelize_1.Op.in]: [constant_1.USER_TYPE.superAdmin, constant_1.USER_TYPE.RM],
                },
            },
            include: [
                {
                    model: init_control_db_1.Role,
                    attributes: ["roleName"],
                },
                {
                    model: init_control_db_1.RMRegistration,
                    attributes: ["ARN", "EUIN"],
                    // required: false,
                    // where: { isDelete: false },
                },
            ],
        },
    ];
    if (forExcel) {
        modalParam = {
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
            include,
        };
        return init_control_db_1.Users.findAll(modalParam);
    }
    else {
        modalParam = {
            where: modelOption,
            attributes,
            order: orderBy,
            subQuery: false,
            raw: true,
            limit,
            offset,
            include,
        };
        return init_control_db_1.Users.findAndCountAll(modalParam);
    }
};
exports.getAllUser = getAllUser;
// function to add user to the db
const addUser = async (body, t) => {
    return init_control_db_1.Users.create(body, { transaction: t });
};
exports.addUser = addUser;
const createUserMapping = async (body, t) => {
    return init_control_db_1.UserMapping.create(body, { transaction: t });
};
exports.createUserMapping = createUserMapping;
//for update user ??
const updateUser = (body, params) => {
    return init_control_db_1.Users.update(body, { where: { id: params }, returning: true });
};
exports.updateUser = updateUser;
// function to delete user from the db
const deleteUser = (params) => {
    return init_control_db_1.Users.destroy({
        where: {
            id: params.id,
        },
    });
};
exports.deleteUser = deleteUser;
//for check unique user name
const checkUserData = (body, params) => {
    const { email, mobile } = body;
    //for update time
    if (params && params.id) {
        return init_control_db_1.Users.findOne({
            where: {
                [sequelize_1.Op.or]: [{ email: email }, { mobile: mobile }],
                id: { [sequelize_1.Op.ne]: params.id },
            },
            raw: true,
        });
        // for add time
    }
    else {
        return init_control_db_1.Users.findOne({
            where: {
                [sequelize_1.Op.or]: [{ email: email }, { mobile: mobile }],
            },
            raw: true,
        });
    }
};
exports.checkUserData = checkUserData;
//for get all user for dropdown
const UserData = (body) => {
    const { email, id } = body;
    return init_control_db_1.Users.findOne({
        where: { email },
        attributes: ["email", "id", "name"],
        raw: true,
    });
};
exports.UserData = UserData;
const updateUserPassword = (body, id) => {
    return init_control_db_1.Users.update({ password: body.newPassword }, { where: { id } });
};
exports.updateUserPassword = updateUserPassword;
const getUserByMobile = (mobile) => {
    return init_control_db_1.Users.findOne({ where: { mobile } });
};
exports.getUserByMobile = getUserByMobile;
const getAllUserType = () => {
    return init_control_db_1.UserType.findAll({
        where: { isActive: true },
    });
};
exports.getAllUserType = getAllUserType;
const getUserTypeById = (id) => {
    return init_control_db_1.UserType.findOne({
        where: { id, isActive: true },
    });
};
exports.getUserTypeById = getUserTypeById;
// Function to get user types for a given email or mobile
const getUserTypesByEmailOrMobile = async (value) => {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    // First find the user by email or mobile
    const user = await init_control_db_1.Users.findOne({
        where: isEmail ? { email: value.toLowerCase() } : { mobile: value },
    });
    if (!user) {
        return [];
    }
    // Get all user mappings for this user with UserType details
    const userMappings = await init_control_db_1.UserMapping.findAll({
        where: { user_id: user.id },
        include: [
            {
                model: init_control_db_1.UserType,
                attributes: ["id", "userType", "init_path"],
                where: { isActive: true },
            },
        ],
        raw: false,
    });
    return userMappings;
};
exports.getUserTypesByEmailOrMobile = getUserTypesByEmailOrMobile;
// Function to create RM Registration
const createRMRegistration = async (body, t) => {
    return init_control_db_1.RMRegistration.create(body, { transaction: t });
};
exports.createRMRegistration = createRMRegistration;
// Function to create Back Office Registration
const createBackOfficeRegistration = async (body, t) => {
    return init_control_db_1.BackOfficeRegistration.create(body, { transaction: t });
};
exports.createBackOfficeRegistration = createBackOfficeRegistration;
// Function to update RM Registration
const updateRMRegistration = async (body, id, t) => {
    const options = { where: { id }, returning: true };
    if (t)
        options.transaction = t;
    return init_control_db_1.RMRegistration.update(body, options);
};
exports.updateRMRegistration = updateRMRegistration;
const getRefData = (userTypeID, refID) => {
    if (!refID)
        return null;
    switch (userTypeID) {
        case constant_1.USER_TYPE.InvestorRegistration:
            return init_control_db_1.InvestorRegistration.findOne({ where: { id: refID } });
        case constant_1.USER_TYPE.partner:
            return init_control_db_1.UserRegistration.findOne({ where: { regId: refID } });
        case constant_1.USER_TYPE.RM:
            return init_control_db_1.RMRegistration.findOne({ where: { id: refID } });
        case constant_1.USER_TYPE.backOffice:
            return init_control_db_1.BackOfficeRegistration.findOne({ where: { id: refID } });
        default:
            return null;
    }
};
exports.getRefData = getRefData;
// Function to get all back office users for dropdown
const getBackOfficeUsers = async () => {
    return init_control_db_1.BackOfficeRegistration.findAll({
        attributes: ["id", "Name", "email"],
    });
};
exports.getBackOfficeUsers = getBackOfficeUsers;
