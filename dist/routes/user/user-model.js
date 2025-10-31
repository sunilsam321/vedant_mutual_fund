"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const sequelize_1 = require("sequelize");
const password_service_1 = require("../../services/password-service");
class Users extends sequelize_1.Model {
    static initModel(sequelize) {
        Users.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            email: {
                type: sequelize_1.DataTypes.STRING,
                set(value) {
                    this.setDataValue("email", value.toLowerCase());
                },
                unique: {
                    name: "email",
                    msg: "email must be unique",
                },
            },
            password: {
                type: sequelize_1.DataTypes.STRING,
                set(value) {
                    let hash = null;
                    if (value?.includes('$2a$10$')) {
                        hash = value;
                    }
                    else {
                        hash = (0, password_service_1.hashPassword)(value);
                    }
                    this.setDataValue("password", hash);
                },
            },
            name: {
                type: sequelize_1.DataTypes.STRING,
            },
            mobile: {
                type: sequelize_1.DataTypes.BIGINT,
            },
            isEmailOTPVerified: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            isMobileOTPVerified: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            emailOTP: {
                type: sequelize_1.DataTypes.STRING(6),
            },
            mobileOTP: {
                type: sequelize_1.DataTypes.STRING(6),
            },
            loginOTP: {
                type: sequelize_1.DataTypes.STRING(6),
            },
            tempPassword: {
                type: sequelize_1.DataTypes.STRING,
            },
            isTempPasswordReq: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            fcmToken: {
                type: sequelize_1.DataTypes.STRING,
            },
            refreshToken: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            deviceId: {
                type: sequelize_1.DataTypes.STRING,
            },
            roleId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            userTypeId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            isPartner: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
            },
        }, {
            sequelize,
        });
        return Users;
    }
}
exports.Users = Users;
