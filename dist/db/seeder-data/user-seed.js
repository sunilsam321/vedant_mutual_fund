"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedUser = void 0;
const constant_1 = require("../../utils/constant");
const users = [
    {
        email: "admin@gmail.com",
        password: "$2a$10$PAPE5WbuLTxiuO6rDV6.8et1LAAki8IowrqsZ.7lpfnzAs.sVvp26", //123456(un-encypted)
        name: 'Admin',
        mobile: 9854565455,
        isEmailOTPVerified: true,
        isMobileOTPVerified: true,
        tempPassword: "",
        isTempPasswordReq: false,
        fcmToken: false,
        refreshToken: false,
        deviceId: false,
        roleId: constant_1.ROLE.superAdmin,
        userTypeId: constant_1.USER_TYPE.superAdmin,
        isPartner: false,
        isActive: true,
        createdBy: 0,
        modifiedBy: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];
const seedUser = async (sequelize) => {
    return sequelize.getQueryInterface().bulkInsert("Users", users);
};
exports.seedUser = seedUser;
